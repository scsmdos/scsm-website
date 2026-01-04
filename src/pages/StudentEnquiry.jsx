import React, { useState } from 'react';
import { User, Phone, Mail, BookOpen, GraduationCap, Send, ChevronRight, CheckCircle2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const StudentEnquiry = () => {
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
                _subject: `NEW STUDENT ENQUIRY: ${data['Student Name']}`,
                _captcha: 'false',
                _replyto: data.email || data.Phone,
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
                    <div className="w-24 h-24 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-8 animate-bounce">
                        <CheckCircle2 size={48} />
                    </div>
                    <h2 className="text-4xl font-black text-gray-900 mb-4 uppercase">Enquiry Received!</h2>
                    <p className="text-gray-500 max-w-md mx-auto font-bold mb-10">
                        We've received your inquiry. One of our counselors will call you shortly to assist you with course details and admission process.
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
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop")' }}
                ></div>
                <div className="absolute inset-0 bg-red-900/90"></div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-4 uppercase tracking-tight">
                        Student <span className="text-blue-900">Enquiry</span>
                    </h1>
                    <p className="text-blue-100 flex items-center justify-center space-x-2 font-medium">
                        <span>Admission</span>
                        <ChevronRight size={16} />
                        <span className="text-white">Quick Enquiry Portal</span>
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-16 mb-20 relative z-20">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-blue-50 flex flex-col md:flex-row">

                        {/* Left Info Panel */}
                        <div className="md:w-1/3 bg-[#0f172a] p-10 text-white flex flex-col justify-between">
                            <div>
                                <h3 className="text-2xl font-black uppercase mb-6 border-l-4 border-red-600 pl-4 leading-tight">Career Growth Begins Here</h3>
                                <p className="text-blue-200/70 text-sm font-bold leading-relaxed mb-8 italic">"Select the right course and build your professional future with SCSM IT Training Center."</p>

                                <div className="space-y-6">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shrink-0">
                                            <GraduationCap size={20} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-400 uppercase">Expert Guidance</p>
                                            <p className="text-xs font-bold">Free Counseling</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-4">
                                        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shrink-0">
                                            <BookOpen size={20} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-400 uppercase">Courses</p>
                                            <p className="text-xs font-bold">Industry Relevant</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 pt-8 border-t border-gray-800">
                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Contact Desk</p>
                                <p className="text-sm font-bold">+91 73608 79262</p>
                            </div>
                        </div>

                        {/* Right Form Panel */}
                        <div className="md:w-2/3 p-10 md:p-14">
                            <div className="mb-10">
                                <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tight">Enquiry Form</h2>
                                <p className="text-gray-400 font-bold uppercase text-[10px] mt-1 tracking-widest">Submit your details and we will call you back</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <input type="hidden" name="_subject" value="New Student Enquiry - SCSM" />

                                <div className="space-y-2">
                                    <label className="text-xs font-black text-blue-900 uppercase ml-2">Full Name</label>
                                    <div className="relative group">
                                        <User className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-600 transition-colors" size={20} />
                                        <input required name="Student Name" type="text" className="w-full pl-14 pr-6 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-red-600 focus:bg-white transition-all font-bold text-gray-700" placeholder="Your Name" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-blue-900 uppercase ml-2">Phone Number</label>
                                        <div className="relative group">
                                            <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-600 transition-colors" size={20} />
                                            <input required name="Phone" type="tel" className="w-full pl-14 pr-6 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-red-600 focus:bg-white transition-all font-bold text-gray-700" placeholder="Mobile No" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-blue-900 uppercase ml-2">Email (Optional)</label>
                                        <div className="relative group">
                                            <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-600 transition-colors" size={20} />
                                            <input name="email" type="email" className="w-full pl-14 pr-6 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-red-600 focus:bg-white transition-all font-bold text-gray-700" placeholder="Email Address" />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black text-blue-900 uppercase ml-2">Interested Course</label>
                                    <div className="relative group">
                                        <BookOpen className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-600 transition-colors" size={20} />
                                        <select required name="Interested Course" className="w-full pl-14 pr-6 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-red-600 focus:bg-white transition-all font-bold text-gray-700 appearance-none">
                                            <option value="">Select a Course</option>
                                            <option>ADCA - Advanced Diploma in Computer Application</option>
                                            <option>DCA - Diploma in Computer Application</option>

                                            <option>English/Hindi Typing</option>
                                            <option>Other Course</option>
                                        </select>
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
                                    <span>{isLoading ? 'SUBMITTING...' : 'REQUEST CALL BACK'}</span>
                                    {!isLoading && <Send size={20} />}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default StudentEnquiry;
