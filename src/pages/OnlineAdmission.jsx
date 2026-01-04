import React, { useState, useEffect } from 'react';
import {
    User, Mail, Phone, MapPin, Calendar, CreditCard, BookOpen,
    Upload, Send, CheckCircle2, AlertCircle, FileText, Users
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const OnlineAdmission = () => {
    useEffect(() => {
        document.title = "Online Admission | SCSM - Sampuran Computer Saksharta Mission";
    }, []);

    const [formData, setFormData] = useState({
        fullName: '',
        fatherName: '',
        motherName: '',
        gender: '',
        dob: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        pinCode: '',
        qualification: '',
        course: '',
        category: 'General',
        aadhaarNumber: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Generate Registration Number: SCSM/Year/Random4Digits
        const regNo = `SCSM/${new Date().getFullYear()}/${Math.floor(1000 + Math.random() * 9000)}`;
        const enrollDate = new Date().toLocaleDateString('en-IN');

        try {
            const studentData = {
                ...formData,
                registrationNumber: regNo,
                enrollmentDate: enrollDate,
                status: 'Verified'
            };

            // 1. Store in LocalStorage for Verification Page
            const existingStudents = JSON.parse(localStorage.getItem('scsm_students') || '[]');
            existingStudents.push(studentData);
            localStorage.setItem('scsm_students', JSON.stringify(existingStudents));

            // 2. Send Email Notification
            const response = await fetch('https://formsubmit.co/ajax/scsmdos@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    _subject: `SCSM NEW ADMISSION: ${formData.fullName}`,
                    _replyto: formData.email,
                    _template: 'table',
                    _captcha: 'false',
                    _autoresponse: `Registration Success! Hello ${formData.fullName}, your application for ${formData.course} at SCSM has been received. Your Registration ID is: ${regNo}. Please visit the center for verification with your documents.`,
                    email: formData.email, // THIS FIELD IS USED BY FORMSUBMIT FOR AUTORESPONSE
                    full_name: formData.fullName,
                    registration_id: regNo,
                    ...studentData
                })
            });

            if (response.ok) {
                setFormData(prev => ({ ...prev, registrationNumber: regNo }));
                setIsSubmitted(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
            setIsSubmitting(false);
        } catch (error) {
            console.error("Admission Error:", error);
            setIsSubmitting(false);
            setFormData(prev => ({ ...prev, registrationNumber: regNo }));
            setIsSubmitted(true);
        }
    };

    if (isSubmitted) {
        const whatsappMsg = `Hello SCSM! I have just applied for admission.\n\nName: ${formData.fullName} \nCourse: ${formData.course} \nReg No: ${formData.registrationNumber} \n\nPlease verify my details.`;
        const whatsappUrl = `https://wa.me/917360879262?text=${encodeURIComponent(whatsappMsg)}`;

        return (
            <div className="min-h-screen bg-gray-50 font-['Outfit']">
                <Navbar />
                <div className="container mx-auto px-4 py-20 md:py-32 flex justify-center">
                    <div className="max-w-2xl w-full bg-white rounded-[32px] md:rounded-[40px] shadow-2xl p-6 md:p-12 text-center border border-green-100">
                        <div className="w-16 h-16 md:w-24 md:h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 md:mb-8 animate-bounce">
                            <CheckCircle2 size={32} className="md:hidden" />
                            <CheckCircle2 size={48} className="hidden md:block" />
                        </div>
                        <h2 className="text-2xl md:text-4xl font-black text-gray-900 mb-4 md:mb-6">Application Submitted!</h2>
                        <div className="bg-green-50 border-2 border-green-200 rounded-2xl md:rounded-3xl p-4 md:p-6 mb-6 md:mb-8 inline-block animate-pulse w-full md:w-auto">
                            <p className="text-[10px] md:text-xs font-bold text-green-600 uppercase mb-1">Your Registration Number</p>
                            <p className="text-xl md:text-3xl font-black text-blue-900 tracking-wider md:tracking-widest break-all md:break-normal">{formData.registrationNumber}</p>
                        </div>
                        <p className="text-gray-600 text-sm md:text-lg mb-8 md:mb-10 leading-relaxed max-w-lg mx-auto">
                            Thank you, <span className="font-bold text-blue-900">{formData.fullName}</span>.
                            Your admission form for <span className="font-bold text-red-600">{formData.course}</span>
                            has been successfully received. An email with your details has been sent to <span className="text-blue-600 font-bold">{formData.email}</span>.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10 text-left">
                            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 h-full">
                                <h4 className="font-bold text-blue-900 mb-2 flex items-center">
                                    <AlertCircle size={18} className="mr-2" /> What's next?
                                </h4>
                                <ul className="text-sm text-blue-800 space-y-2">
                                    <li>• Document verification at center.</li>
                                    <li>• Registration fee payment.</li>
                                    <li>• Batch timing allocation.</li>
                                </ul>
                            </div>
                            <div className="bg-green-50 p-6 rounded-2xl border border-green-100 h-full">
                                <h4 className="font-bold text-green-900 mb-2 flex items-center">
                                    <Phone size={18} className="mr-2" /> Confirm via WhatsApp
                                </h4>
                                <p className="text-xs text-green-800 mb-4">Click below to send your Registration ID to our center for faster approval.</p>
                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center space-x-2 bg-green-600 text-white px-4 py-3 rounded-xl font-bold text-sm w-full justify-center hover:bg-green-700 transition-colors"
                                >
                                    <span>Send Details</span>
                                    <Send size={16} />
                                </a>
                            </div>
                        </div>

                        <button
                            onClick={() => window.location.href = '/'}
                            className="px-10 py-4 bg-linear-to-r from-blue-900 to-red-600 text-white font-bold rounded-xl shadow-xl hover:-translate-y-1 transition-all w-full md:w-auto"
                        >
                            Return to Homepage
                        </button>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 font-['Outfit']">
            <Navbar />

            {/* Page Header */}
            <div className="bg-[#0f172a] py-20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/10 blur-[120px] rounded-full"></div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-black text-white mb-4 uppercase tracking-tight">
                        Online <span className="text-red-500">Admission</span> Portal
                    </h1>
                    <div className="flex items-center justify-center space-x-2 text-blue-200">
                        <Users size={18} />
                        <span className="text-sm font-medium">Join 5000+ Successful Students</span>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-10 mb-20 relative z-20">
                <div className="max-w-4xl mx-auto bg-white rounded-[32px] shadow-2xl overflow-hidden border border-gray-100">
                    <div className="p-8 md:p-12">
                        <form onSubmit={handleSubmit} className="space-y-12">

                            {/* Personal Details */}
                            <section>
                                <div className="flex items-center space-x-3 mb-8 pb-3 border-b-2 border-red-50">
                                    <div className="w-10 h-10 bg-red-100 text-red-600 rounded-xl flex items-center justify-center ">
                                        <User size={20} />
                                    </div>
                                    <h3 className="text-xl font-black text-gray-900 uppercase">Personal Information</h3>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-1">
                                        <label className="text-xs font-black text-gray-400 uppercase ml-2">Full Name (as per ID)</label>
                                        <input required name="fullName" value={formData.fullName} onChange={handleChange} className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-red-500 focus:bg-white transition-all outline-none" placeholder="Enter your full name" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-black text-gray-400 uppercase ml-2">Father's Name</label>
                                        <input required name="fatherName" value={formData.fatherName} onChange={handleChange} className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-red-500 focus:bg-white transition-all outline-none" placeholder="Father's full name" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-black text-gray-400 uppercase ml-2">Mother's Name</label>
                                        <input required name="motherName" value={formData.motherName} onChange={handleChange} className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-red-500 focus:bg-white transition-all outline-none" placeholder="Mother's full name" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <label className="text-xs font-black text-gray-400 uppercase ml-2">Gender</label>
                                            <select required name="gender" value={formData.gender} onChange={handleChange} className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-red-500 focus:bg-white transition-all outline-none appearance-none">
                                                <option value="">Select</option>
                                                <option value="Male">Male</option>
                                                <option value="Female">Female</option>
                                                <option value="Other">Other</option>
                                            </select>
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-xs font-black text-gray-400 uppercase ml-2">D.O.B</label>
                                            <input required type="date" name="dob" value={formData.dob} onChange={handleChange} className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-red-500 focus:bg-white transition-all outline-none" />
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Contact Details */}
                            <section>
                                <div className="flex items-center space-x-3 mb-8 pb-3 border-b-2 border-blue-50">
                                    <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center ">
                                        <Phone size={20} />
                                    </div>
                                    <h3 className="text-xl font-black text-gray-900 uppercase">Contact Details</h3>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-1">
                                        <label className="text-xs font-black text-gray-400 uppercase ml-2">Email Address</label>
                                        <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-blue-500 focus:bg-white transition-all outline-none" placeholder="example@email.com" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-black text-gray-400 uppercase ml-2">Mobile Number</label>
                                        <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-blue-500 focus:bg-white transition-all outline-none" placeholder="+91 XXXXX XXXXX" />
                                    </div>
                                    <div className="md:col-span-2 space-y-1">
                                        <label className="text-xs font-black text-gray-400 uppercase ml-2">Full Address</label>
                                        <textarea required name="address" value={formData.address} onChange={handleChange} rows="3" className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-blue-500 focus:bg-white transition-all outline-none resize-none" placeholder="Enter your persistent address"></textarea>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <label className="text-xs font-black text-gray-400 uppercase ml-2">City</label>
                                            <input required name="city" value={formData.city} onChange={handleChange} className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-blue-500 focus:bg-white transition-all outline-none" placeholder="City" />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-xs font-black text-gray-400 uppercase ml-2">Pin Code</label>
                                            <input required name="pinCode" value={formData.pinCode} onChange={handleChange} className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-blue-500 focus:bg-white transition-all outline-none" placeholder="Pin code" />
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-black text-gray-400 uppercase ml-2">Aadhaar Number</label>
                                        <input required name="aadhaarNumber" value={formData.aadhaarNumber} onChange={handleChange} className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-blue-500 focus:bg-white transition-all outline-none" placeholder="12 Digit Aadhaar" />
                                    </div>
                                </div>
                            </section>

                            {/* Academic Details */}
                            <section>
                                <div className="flex items-center space-x-3 mb-8 pb-3 border-b-2 border-indigo-50">
                                    <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center ">
                                        <BookOpen size={20} />
                                    </div>
                                    <h3 className="text-xl font-black text-gray-900 uppercase">Course Selection</h3>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-1">
                                        <label className="text-xs font-black text-gray-400 uppercase ml-2">Desired Course</label>
                                        <select required name="course" value={formData.course} onChange={handleChange} className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-indigo-500 focus:bg-white transition-all outline-none appearance-none">
                                            <option value="">Select a Course</option>
                                            <optgroup label="IT & Software">
                                                <option value="ADCA">ADCA (12 Months)</option>
                                                <option value="DCA">DCA (6 Months)</option>
                                                <option value="Tally Prime">Tally Prime with GST</option>
                                                <option value="DTP">DTP (Graphics)</option>
                                                <option value="FTTP">FTTP (Fast Track)</option>
                                                <option value="DTTP">DTTP (Deep Track)</option>
                                            </optgroup>
                                            <optgroup label="Typing Wing">
                                                <option value="English Typing">English Typing</option>
                                                <option value="Hindi Typing">Hindi Typing</option>
                                            </optgroup>
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-black text-gray-400 uppercase ml-2">Last Qualification</label>
                                        <select required name="qualification" value={formData.qualification} onChange={handleChange} className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-indigo-500 focus:bg-white transition-all outline-none appearance-none">
                                            <option value="">Select</option>
                                            <option value="Below 10th">Below 10th</option>
                                            <option value="Metric (10th)">Metric (10th)</option>
                                            <option value="Intermediate (12th)">Intermediate (12th)</option>
                                            <option value="Graduation">Graduation</option>
                                            <option value="Post Graduation">Post Graduation</option>
                                        </select>
                                    </div>
                                </div>
                            </section>

                            {/* Submit Area */}
                            <div className="pt-8 border-t border-gray-100">
                                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                                    <div className="flex items-center space-x-2 text-gray-400 italic text-sm">
                                        <FileText size={16} />
                                        <span>I hereby declare that the details provided are correct.</span>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className={`w-full md:w-auto px-12 py-5 rounded-[20px] text-white font-black text-lg flex items-center justify-center space-x-3 transition-all shadow-2xl ${isSubmitting
                                            ? 'bg-gray-400 cursor-not-allowed'
                                            : 'bg-gradient-to-r from-blue-900 to-red-600 hover:shadow-red-500/30 hover:-translate-y-1'
                                            }`}
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                                <span>Processing Application...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Complete Admission</span>
                                                <Send size={22} />
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>

                    {/* Side Info */}
                    <div className="bg-gray-900 p-8 md:p-12 text-white overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-red-500">
                                    <CheckCircle2 />
                                </div>
                                <div>
                                    <h5 className="font-bold">Instant SMS</h5>
                                    <p className="text-gray-400 text-xs italic">After verification</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-blue-500">
                                    <Users />
                                </div>
                                <div>
                                    <h5 className="font-bold">Reserved Seat</h5>
                                    <p className="text-gray-400 text-xs italic">For 48 Hours</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-yellow-500">
                                    <CreditCard />
                                </div>
                                <div>
                                    <h5 className="font-bold">Easy Payment</h5>
                                    <p className="text-gray-400 text-xs italic">Directly at center</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default OnlineAdmission;
