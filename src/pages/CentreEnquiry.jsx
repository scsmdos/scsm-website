import React, { useState } from 'react';
import { Building2, User, Phone, Mail, MapPin, Send, MessageSquare, ChevronRight, CheckCircle2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const CentreEnquiry = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        // Using formsubmit.co
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());

        fetch("https://formsubmit.co/ajax/scsmdos@gmail.com", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                _subject: `NEW CENTRE FRANCHISE ENQUIRY: ${data['Owner Name']}`,
                _captcha: 'false',
                _replyto: data.email,
                _template: 'table',
                email: data.email,
                ...data
            })
        })
            .then(response => response.json())
            .then(data => {
                setIsLoading(false);
                setIsSubmitted(true);
            })
            .catch(error => {
                console.error("Error:", error);
                setIsLoading(false);
            });
    };

    if (isSubmitted) {
        return (
            <div className="min-h-screen bg-white font-['Outfit']">
                <Navbar />
                <div className="container mx-auto px-4 py-32 flex flex-col items-center justify-center text-center">
                    <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8 animate-bounce">
                        <CheckCircle2 size={48} />
                    </div>
                    <h2 className="text-4xl font-black text-gray-900 mb-4 uppercase">Enquiry Submitted!</h2>
                    <p className="text-gray-500 max-w-md mx-auto font-bold mb-10">
                        Thank you for your interest in SCSM. Our franchise department will contact you within 24-48 hours with more details.
                    </p>
                    <button
                        onClick={() => window.location.href = '/'}
                        className="px-10 py-4 bg-blue-900 text-white font-black rounded-2xl hover:bg-red-600 transition-all uppercase tracking-widest"
                    >
                        Back to Home
                    </button>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 font-['Outfit']">
            <Navbar />

            {/* Banner Section */}
            <div className="relative py-28 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop")' }}
                ></div>
                <div className="absolute inset-0 bg-[#0f172a]/95"></div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-4 uppercase tracking-tight">
                        Centre <span className="text-red-500">Franchise</span>
                    </h1>
                    <p className="text-blue-200 flex items-center justify-center space-x-2 font-medium">
                        <span>Partnership</span>
                        <ChevronRight size={16} />
                        <span className="text-white">New Centre Enquiry</span>
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-16 mb-20 relative z-20">
                <div className="max-w-4xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* Info Section */}
                        <div className="lg:col-span-1 space-y-6">
                            <div className="bg-blue-900 rounded-[32px] p-8 text-white shadow-2xl">
                                <h3 className="text-xl font-black mb-6 uppercase tracking-tight border-b border-blue-800 pb-4">Why SCSM?</h3>
                                <ul className="space-y-4">
                                    {[
                                        "Nationwide Recognition",
                                        "Comprehensive Curriculum",
                                        "Marketing Support",
                                        "LMS Access",
                                        "Examination Support"
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex items-center space-x-3 text-sm font-bold">
                                            <CheckCircle2 size={16} className="text-red-500 shrink-0" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="bg-white rounded-[32px] p-8 shadow-xl border border-blue-50">
                                <h4 className="font-black text-gray-900 uppercase mb-4 text-sm">Need Help?</h4>
                                <div className="space-y-4">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-10 h-10 bg-red-100 text-red-600 rounded-xl flex items-center justify-center">
                                            <Phone size={18} />
                                        </div>
                                        <div className="text-xs font-black text-gray-700">+91 73608 79262</div>
                                    </div>
                                    <div className="flex items-center space-x-4">
                                        <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                                            <Mail size={18} />
                                        </div>
                                        <div className="text-xs font-black text-gray-700 shrink-0">scsmdos@gmail.com</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Form Section */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-[40px] shadow-2xl p-8 md:p-12 border border-blue-50">
                                <div className="mb-10">
                                    <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tight">Franchise Form</h2>
                                    <p className="text-gray-400 font-bold uppercase text-[10px] mt-1 tracking-widest">Apply to become an authorized SCSM Training Centre</p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <input type="hidden" name="_subject" value="New Centre Enquiry - SCSM" />
                                    <input type="hidden" name="_template" value="table" />

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-blue-900 uppercase ml-2">Proposed Owner Name</label>
                                            <div className="relative group">
                                                <User className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-600 transition-colors" size={20} />
                                                <input required name="Owner Name" type="text" className="w-full pl-14 pr-6 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-red-600 focus:bg-white transition-all font-bold text-gray-700" placeholder="Full Name" />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-blue-900 uppercase ml-2">Proposed Centre Name</label>
                                            <div className="relative group">
                                                <Building2 className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-600 transition-colors" size={20} />
                                                <input required name="Centre Name" type="text" className="w-full pl-14 pr-6 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-red-600 focus:bg-white transition-all font-bold text-gray-700" placeholder="e.g. Acme Computer Inst." />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-blue-900 uppercase ml-2">Mobile Number</label>
                                            <div className="relative group">
                                                <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-600 transition-colors" size={20} />
                                                <input required name="Phone" type="tel" className="w-full pl-14 pr-6 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-red-600 focus:bg-white transition-all font-bold text-gray-700" placeholder="10-digit number" />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-blue-900 uppercase ml-2">Email Address</label>
                                            <div className="relative group">
                                                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-600 transition-colors" size={20} />
                                                <input required name="email" type="email" className="w-full pl-14 pr-6 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-red-600 focus:bg-white transition-all font-bold text-gray-700" placeholder="example@email.com" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-blue-900 uppercase ml-2">Centre Location Address</label>
                                        <div className="relative group">
                                            <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-600 transition-colors" size={20} />
                                            <input required name="Address" type="text" className="w-full pl-14 pr-6 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-red-600 focus:bg-white transition-all font-bold text-gray-700" placeholder="Complete Street Address, City, State" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-blue-900 uppercase ml-2">Additional Message</label>
                                        <div className="relative group">
                                            <MessageSquare className="absolute left-5 top-6 text-gray-400 group-focus-within:text-red-600 transition-colors" size={20} />
                                            <textarea name="Message" rows="4" className="w-full pl-14 pr-6 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-red-600 focus:bg-white transition-all font-bold text-gray-700" placeholder="Describe your experience or ask questions..."></textarea>
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className={`w-full py-5 rounded-2xl text-white font-black text-lg uppercase tracking-widest shadow-2xl transition-all flex items-center justify-center space-x-3 ${isLoading
                                            ? 'bg-gray-400 cursor-not-allowed'
                                            : 'bg-linear-to-r from-blue-900 to-red-600 hover:-translate-y-1 hover:shadow-red-500/30'
                                            }`}
                                    >
                                        <span>{isLoading ? 'SUBMITTING...' : 'SEND ENQUIRY'}</span>
                                        {!isLoading && <Send size={20} />}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default CentreEnquiry;
