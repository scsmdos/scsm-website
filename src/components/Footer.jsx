import React from 'react';
import {
    Phone,
    Mail,
    MapPin,
    Facebook,
    Instagram,
    Youtube,
    Linkedin,
    Twitter,
    ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import footerLogo from '../assets/footer-logo.png';

const Footer = () => {
    const quickLinks = [
        { name: 'Home', path: '/' },
        { name: 'About SCSM', path: '/about-scsm' },
        { name: 'Our Gallery', path: '/gallery' },
        { name: 'Online Admission', path: '/admission' },
        { name: 'Student Enquiry', path: '/student-enquiry' },
        { name: 'Contact Us', path: '/contact' }
    ];

    return (
        <>
            {/* Premium Slant Divider */}
            <div className="relative w-full h-16 md:h-24 overflow-hidden -mb-1">
                <div
                    className="absolute inset-0 bg-blue-950"
                    style={{ clipPath: 'polygon(0 100%, 100% 0, 100% 100%)' }}
                ></div>
                <div className="absolute top-0 left-0 w-full h-0.5 bg-linear-to-r from-transparent via-red-600 to-transparent opacity-50"></div>
            </div>

            <footer className="relative text-white font-['Outfit'] overflow-hidden">

                {/* Background Image with Dark Blue Gradient Overlay */}
                <div
                    className="absolute inset-0 bg-cover bg-fixed bg-center bg-no-repeat grayscale-30"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1531297484001-80022131f5a1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80')`
                    }}
                >
                    <div className="absolute inset-0 bg-linear-to-b from-blue-950/95 via-blue-900/90 to-blue-950 backdrop-blur-[1px]"></div>
                </div>

                {/* Main Footer Content */}
                <div className="container mx-auto px-4 py-16 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

                        {/* Column 1: About */}
                        <div className="space-y-6">
                            {/* Brand / Logo */}
                            <div className="flex items-center space-x-3">
                                <div className="flex flex-col items-center">
                                    <img src={footerLogo} alt="Logo" className="w-20 h-15" />
                                </div>
                            </div>

                            <p className="text-gray-300 leading-relaxed text-sm">
                                Empowering students with practical digital skills through expert guidance and hands-on learning.
                            </p>

                            <Link to="/contact" className="group/btn inline-flex items-center space-x-2 bg-red-600 hover:bg-white hover:text-red-600 text-white px-8 py-3 rounded-full font-bold transition-all duration-300 transform hover:scale-105 shadow-lg shadow-red-900/50">
                                <span>Contact Us</span>
                                <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                            </Link>

                            {/* Social Icons */}
                            <div className="flex space-x-3 pt-4">
                                {[
                                    { Icon: Facebook, color: 'hover:bg-blue-600', url: 'https://www.facebook.com/profile.php?id=61585785444096' },
                                    { Icon: Instagram, color: 'hover:bg-pink-600', url: 'https://www.instagram.com/scsm.dos/' },
                                    { Icon: Youtube, color: 'hover:bg-red-600', url: 'https://www.youtube.com/@scsmcomputerclasses' },
                                    { Icon: Linkedin, color: 'hover:bg-blue-700', url: 'https://www.linkedin.com/company/sampuran-computer-saksharta-mission/?viewAsMember=true' }
                                ].map(({ Icon, color, url }, idx) => (
                                    <a
                                        key={idx}
                                        href={url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center ${color} transition-all duration-300 transform hover:scale-110 hover:-translate-y-1`}
                                    >
                                        <Icon size={18} />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Column 2: Quick Links */}
                        <div className="space-y-6">
                            <h4 className="text-xl font-bold text-white relative inline-block pb-3">
                                Quick Links
                                <div className="absolute bottom-0 left-0 w-16 h-1 bg-red-600 rounded-full"></div>
                            </h4>

                            <ul className="space-y-3">
                                {quickLinks.map((link, idx) => (
                                    <li key={idx}>
                                        <Link
                                            to={link.path}
                                            className="group/link flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-300"
                                        >
                                            <ArrowRight size={14} className="text-red-500 group-hover/link:translate-x-1 transition-transform" />
                                            <span className="group-hover/link:translate-x-1 transition-transform">{link.name}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 3: Contact Info */}
                        <div className="space-y-6">
                            <h4 className="text-xl font-bold text-white relative inline-block pb-3">
                                Contact Info
                                <div className="absolute bottom-0 left-0 w-16 h-1 bg-red-600 rounded-full"></div>
                            </h4>

                            <div className="space-y-4">
                                {/* Phone 1 */}
                                <a href="tel:+917360879262" className="group/contact flex items-start space-x-3 hover:translate-x-2 transition-transform duration-300">
                                    <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center shrink-0 group-hover/contact:scale-110 transition-transform">
                                        <Phone size={18} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 uppercase tracking-wider">Call Us</p>
                                        <p className="text-white font-semibold">+91 73608 79262</p>
                                    </div>
                                </a>

                                {/* Phone 2 */}
                                <a href="tel:+917360879262" className="group/contact flex items-start space-x-3 hover:translate-x-2 transition-transform duration-300">
                                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center shrink-0 group-hover/contact:scale-110 transition-transform">
                                        <Phone size={18} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 uppercase tracking-wider">Support</p>
                                        <p className="text-white font-semibold">+91 73608 79262</p>
                                    </div>
                                </a>

                                {/* Email */}
                                <a href="mailto:scsmdos@gmail.com" className="group/contact flex items-start space-x-3 hover:translate-x-2 transition-transform duration-300">
                                    <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center shrink-0 group-hover/contact:scale-110 transition-transform">
                                        <Mail size={18} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 uppercase tracking-wider">Email</p>
                                        <p className="text-white font-semibold break-all">scsmdos@gmail.com</p>
                                    </div>
                                </a>

                                {/* Address */}
                                <a
                                    href="https://maps.app.goo.gl/9yGvFw7yG1wE8m4C7"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group/contact flex items-start space-x-3 hover:translate-x-2 transition-transform duration-300"
                                >
                                    <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center shrink-0 group-hover/contact:scale-110 transition-transform">
                                        <MapPin size={18} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 uppercase tracking-wider">Location</p>
                                        <p className="text-white font-semibold text-sm leading-relaxed">
                                            Rajputana Muhalla Dehri on Sone Rohtas Bihar 821307
                                        </p>
                                    </div>
                                </a>
                            </div>
                        </div>

                        {/* Column 4: Map Location */}
                        <div className="space-y-6">
                            <h4 className="text-xl font-bold text-white relative inline-block pb-3">
                                Our Location
                                <div className="absolute bottom-0 left-0 w-16 h-1 bg-red-600 rounded-full"></div>
                            </h4>

                            {/* Google Map Embed */}
                            <div className="rounded-xl overflow-hidden border-2 border-white/20 hover:border-red-500/50 transition-colors duration-300 shadow-2xl">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3618.7231982083963!2d84.1816238!3d24.9074217!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398daeb5c8882889%3A0x7ddd7b584fe4104f!2sSAMPURAN%20COMPUTER%20SAKSHARTA%20MISSION!5e0!3m2!1sen!2sin!4v1766596946645!5m2!1sen!2sin"
                                    width="100%"
                                    height="250"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="grayscale hover:grayscale-0 transition-all duration-500"
                                ></iframe>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 bg-black/30 backdrop-blur-sm relative z-10">
                    <div className="container mx-auto px-4 py-6">
                        <div className="text-center">
                            <p className="text-gray-400 text-sm">
                                © Copyright {new Date().getFullYear()} <span className="text-white font-bold">Sampuran Computer Saksharta Mission</span> All Rights Reserved.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Floating Call Button (Left Side) with Ring Animation */}
                <a
                    href="tel:+917360879262"
                    className="fixed bottom-6 left-6 z-40 group/call scale-90 md:scale-100"
                >
                    {/* Pulsing Rings */}
                    <div className="absolute inset-0 w-12 h-12">
                        <div className="absolute inset-0 bg-red-500 rounded-full animate-ring opacity-40"></div>
                        <div className="absolute inset-0 bg-red-500 rounded-full animate-ring opacity-30" style={{ animationDelay: '0.5s' }}></div>
                    </div>

                    {/* Main Button */}
                    <div className="relative w-12 h-12 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center shadow-2xl hover:shadow-red-500/50 transition-all duration-300 transform group-hover/call:scale-110">
                        <Phone size={20} className="text-white animate-pulse" />
                    </div>
                </a>

                {/* Floating WhatsApp Button (Right Side) - SHIFTED UP */}
                <a
                    href="https://wa.me/917360879262"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fixed bottom-20 right-6 z-40 w-12 h-12 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-2xl hover:shadow-green-500/50 transition-all duration-300 transform hover:scale-110 animate-bounce scale-90 md:scale-100"
                >
                    <FaWhatsapp size={24} className="text-white" />
                </a>

            </footer>
        </>
    );
};

export default Footer;
