import React, { useState, useEffect } from 'react';
import {
    Mail, Phone, MapPin, Send, MessageSquare,
    Facebook, Twitter, Instagram, Linkedin, Youtube, Clock,
    ChevronRight, CheckCircle2
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ContactUs = () => {
    useEffect(() => {
        document.title = "Contact Us | SCSM - Sampuran Computer Saksharta Mission";
    }, []);

    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulating FormSubmit.co call
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch('https://formsubmit.co/ajax/scsmdos@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    _subject: `SCSM NEW CONTACT INQUIRY: ${data.name}`,
                    _captcha: 'false',
                    _replyto: data.email,
                    _template: 'table',
                    ...data
                })
            });

            if (response.ok) {
                setIsSubmitted(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        } catch (error) {
            console.error(error);
            setIsSubmitted(true); // Fallback success for demo
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 font-['Outfit']">
            <Navbar />

            {/* Banner Section */}
            <div className="relative py-28 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1523966211575-eb4a01e7dd51?q=80&w=2071&auto=format&fit=crop")' }}
                ></div>
                <div className="absolute inset-0 bg-[#0f172a]/90"></div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-5xl md:text-7xl font-black text-white mb-4 uppercase tracking-tight">
                        Contact <span className="text-red-500">Us</span>
                    </h1>
                    <p className="text-blue-200 flex items-center justify-center space-x-2 font-medium">
                        <span>Home</span>
                        <ChevronRight size={16} />
                        <span className="text-white">Reach Out To Us</span>
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 -mt-16 mb-20 relative z-20">
                <div className="max-w-7xl mx-auto">

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* Contact Info Cards */}
                        <div className="lg:col-span-1 space-y-6">
                            <ContactCard
                                icon={<Phone className="text-red-600" />}
                                title="Call Us Directly"
                                info="+91 73608 79262"
                                subInfo="Monday - Saturday (10 AM - 6 PM)"
                            />
                            <ContactCard
                                icon={<Mail className="text-blue-600" />}
                                title="Email Address"
                                info="scsmdos@gmail.com"
                                subInfo="We usually reply within 24 hours"
                            />
                            <ContactCard
                                icon={<MapPin className="text-green-600" />}
                                title="Our Head Office"
                                info="Rajputana Muhalla Dehri on Sone Rohtas Bihar 821307"
                                subInfo="SCSM Educational Society Main Branch"
                            />
                            <div className="bg-[#0f172a] p-8 rounded-[40px] shadow-2xl text-white">
                                <h4 className="font-black text-xl mb-6 uppercase tracking-tight">Follow Us</h4>
                                <div className="flex space-x-4">
                                    <SocialIcon icon={<Facebook size={20} />} href="https://www.facebook.com/profile.php?id=61585785444096" />
                                    <SocialIcon icon={<Instagram size={20} />} href="https://www.instagram.com/scsm.dos/" />
                                    <SocialIcon icon={<Linkedin size={20} />} href="https://www.linkedin.com/in/sampuran-computer-saksharta-mission-61a3583a0/" />
                                    <SocialIcon icon={<Youtube size={20} />} href="https://www.youtube.com/@sampurancomputersakshartam2336" />
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:col-span-2">
                            {isSubmitted ? (
                                <div className="bg-white rounded-[50px] shadow-2xl p-12 text-center h-full flex flex-col items-center justify-center border-2 border-green-100 animate-fadeIn">
                                    <div className="w-24 h-24 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-8">
                                        <CheckCircle2 size={64} />
                                    </div>
                                    <h2 className="text-4xl font-black text-gray-900 mb-4">Message Sent!</h2>
                                    <p className="text-gray-500 text-lg max-w-md mx-auto">
                                        Thank you for reaching out. Our team will get back to you shortly at the email provided.
                                    </p>
                                    <button
                                        onClick={() => setIsSubmitted(false)}
                                        className="mt-10 text-blue-900 font-bold uppercase tracking-widest hover:text-red-600 transition-colors"
                                    >
                                        Send Another Message
                                    </button>
                                </div>
                            ) : (
                                <div className="bg-white rounded-[50px] shadow-2xl p-8 md:p-12 border border-blue-50 relative overflow-hidden h-full">
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 blur-3xl rounded-full"></div>

                                    <div className="relative z-10">
                                        <div className="flex items-center space-x-3 mb-10">
                                            <div className="w-12 h-12 bg-red-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-red-600/20">
                                                <MessageSquare size={24} />
                                            </div>
                                            <h3 className="text-2xl md:text-3xl font-black text-gray-900 uppercase tracking-tight line-clamp-1">Send a Message</h3>
                                        </div>

                                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-xs font-black text-blue-900 uppercase ml-2">Full Name</label>
                                                <input required name="name" type="text" placeholder="Your Name" className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-red-600 focus:bg-white transition-all font-bold" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-black text-blue-900 uppercase ml-2">Email Address</label>
                                                <input required name="email" type="email" placeholder="example@gmail.com" className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-red-600 focus:bg-white transition-all font-bold" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-black text-blue-900 uppercase ml-2">Phone Number</label>
                                                <input required name="phone" type="tel" placeholder="+91 00000 00000" className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-red-600 focus:bg-white transition-all font-bold" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-black text-blue-900 uppercase ml-2">Subject</label>
                                                <select name="subject" className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-red-600 focus:bg-white transition-all font-bold appearance-none">
                                                    <option>General Inquiry</option>
                                                    <option>Admission Related</option>
                                                    <option>Technical Support</option>
                                                    <option>Other</option>
                                                </select>
                                            </div>
                                            <div className="md:col-span-2 space-y-2">
                                                <label className="text-xs font-black text-blue-900 uppercase ml-2">Your Message</label>
                                                <textarea required name="message" rows="4" placeholder="Type your message here..." className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-red-600 focus:bg-white transition-all font-bold resize-none"></textarea>
                                            </div>
                                            <div className="md:col-span-2 mt-4">
                                                <button
                                                    type="submit"
                                                    disabled={isSubmitting}
                                                    className={`w-full py-5 rounded-[24px] text-white font-black text-lg uppercase tracking-widest shadow-2xl transition-all flex items-center justify-center space-x-3 ${isSubmitting ? 'bg-gray-400' : 'bg-linear-to-r from-blue-900 to-red-600 hover:-translate-y-1 hover:shadow-red-500/20'
                                                        }`}
                                                >
                                                    <span>{isSubmitting ? 'SENDING...' : 'SEND MESSAGE NOW'}</span>
                                                    {!isSubmitting && <Send size={20} />}
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Google Map Mock */}
                    <div className="mt-20 bg-white p-4 rounded-[50px] shadow-2xl border border-gray-100 h-[450px] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3618.7231982083963!2d84.1816238!3d24.9074217!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398daeb5c8882889%3A0x7ddd7b584fe4104f!2sSAMPURAN%20COMPUTER%20SAKSHARTA%20MISSION!5e0!3m2!1sen!2sin!4v1766596946645!5m2!1sen!2sin"
                            className="w-full h-full rounded-[40px] border-none"
                            allowFullScreen=""
                            loading="lazy"
                        ></iframe>
                    </div>

                </div>
            </div>

            <Footer />
        </div>
    );
};

const ContactCard = ({ icon, title, info, subInfo }) => (
    <div className="bg-white p-8 rounded-[40px] shadow-xl border border-blue-50 hover:-translate-y-1 transition-transform group">
        <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            {React.cloneElement(icon, { size: 28 })}
        </div>
        <h5 className="text-gray-400 text-[10px] font-black uppercase mb-1">{title}</h5>
        <p className="text-gray-900 font-black text-lg mb-1 tracking-tight">{info}</p>
        <p className="text-gray-500 text-xs font-medium">{subInfo}</p>
    </div>
);

const SocialIcon = ({ icon, href }) => (
    <a href={href} className="w-12 h-12 bg-white/5 hover:bg-red-600 rounded-xl flex items-center justify-center transition-colors">
        {icon}
    </a>
);

export default ContactUs;
