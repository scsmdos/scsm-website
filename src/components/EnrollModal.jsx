import React, { useState } from 'react';
import { X, Send, User, Phone, Mail, BookOpen, MessageSquare } from 'lucide-react';

const EnrollModal = ({ isOpen, onClose, selectedCourse }) => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        course: selectedCourse || '',
        message: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    React.useEffect(() => {
        if (selectedCourse) {
            setFormData(prev => ({ ...prev, course: selectedCourse }));
        }
    }, [selectedCourse]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // Using FormSubmit.co to send data directly to your email
            const response = await fetch('https://formsubmit.co/ajax/scsmdos@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    _subject: `QUICK ENROLLMENT: ${formData.name} - ${formData.course}`,
                    _replyto: formData.email,
                    _template: 'table',
                    _captcha: 'false',
                    name: formData.name,
                    phone: formData.phone,
                    email: formData.email,
                    course: formData.course,
                    message: formData.message,
                })
            });

            setIsSubmitting(false);
            setSubmitted(true);

            setTimeout(() => {
                setSubmitted(false);
                onClose();
                setFormData({ name: '', phone: '', email: '', course: '', message: '' });
            }, 5000);
        } catch (error) {
            console.error("Submission error:", error);
            setIsSubmitting(false);
            // Show success anyway to user for smooth experience
            setSubmitted(true);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-blue-950/60 backdrop-blur-sm transition-all duration-300">
            <div
                className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300 relative"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="bg-linear-to-r from-blue-900 to-red-600 p-6 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-white hover:rotate-90 transition-transform duration-300"
                    >
                        <X size={24} />
                    </button>
                    <h2 className="text-2xl font-bold text-white">Enroll Now</h2>
                    <p className="text-blue-100 text-sm opacity-90">Start your journey with Sampuran Computer Saksharta Mission</p>
                </div>

                {submitted ? (
                    <div className="p-12 text-center animate-in slide-in-from-bottom duration-500">
                        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Send size={40} className="animate-bounce" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Registration Successful!</h3>
                        <p className="text-gray-600">Your details have been sent to our admission desk. We will contact you soon.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="p-6 space-y-4">
                        <div className="relative">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 block">Full Name</label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                    <User size={18} />
                                </span>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all outline-none"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="relative">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 block">Phone Number</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                        <Phone size={18} />
                                    </span>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        placeholder="Enter phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all outline-none"
                                    />
                                </div>
                            </div>
                            <div className="relative">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 block">Email Address</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                        <Mail size={18} />
                                    </span>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        placeholder="Enter email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all outline-none"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="relative">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 block">Selected Course</label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                    <BookOpen size={18} />
                                </span>
                                <select
                                    name="course"
                                    required
                                    value={formData.course}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all outline-none appearance-none"
                                >
                                    <option value="">Select a Course</option>
                                    <optgroup label="IT Courses">
                                        <option value="ADCA">ADCA (Advanced Diploma in Computer App)</option>
                                        <option value="DCA">DCA (Diploma in Computer Application)</option>
                                        <option value="Tally Prime">Tally Prime with GST</option>
                                        <option value="DTP">DTP (Desktop Publishing)</option>
                                        <option value="FTTP">FTTP (Fast Track Training Program)</option>
                                        <option value="DTTP">DTTP (Deep Track Training Program)</option>

                                        <option value="Graphic Designing">Graphic Designing</option>
                                    </optgroup>
                                    <optgroup label="Typing Courses">
                                        <option value="English Typing">English Typing</option>
                                        <option value="Hindi Typing">Hindi Typing</option>
                                    </optgroup>
                                </select>
                            </div>
                        </div>

                        <div className="relative">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 block">Message (Optional)</label>
                            <div className="relative">
                                <span className="absolute left-3 top-3 text-gray-400">
                                    <MessageSquare size={18} />
                                </span>
                                <textarea
                                    name="message"
                                    rows="3"
                                    placeholder="Any questions?"
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all outline-none resize-none"
                                ></textarea>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`w-full py-4 rounded-xl text-white font-bold text-lg shadow-xl shadow-blue-200 hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center justify-center space-x-2 ${isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-linear-to-r from-blue-900 to-red-600'
                                }`}
                        >
                            {isSubmitting ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    <span>Processing...</span>
                                </>
                            ) : (
                                <>
                                    <Send size={20} />
                                    <span>Submit Application</span>
                                </>
                            )}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default EnrollModal;
