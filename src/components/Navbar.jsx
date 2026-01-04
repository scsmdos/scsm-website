import React, { useState, useEffect } from 'react';
import {
    Phone,
    Mail,
    Menu,
    X,
    ChevronDown
} from 'lucide-react';
import {
    FaFacebook,
    FaInstagram,
    FaYoutube,
    FaLinkedin,
    FaTwitter
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import logo from '../assets/Logo.png';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
        setActiveDropdown(null);
    };

    const toggleDropdown = (index) => {
        setActiveDropdown(activeDropdown === index ? null : index);
    };

    const menuItems = [
        { title: "Home", href: "/", hasDropdown: false },
        { title: "About Us", href: "#", hasDropdown: true },
        { title: "Courses", href: "#", hasDropdown: true },
        { title: "Admission", href: "/admission", hasDropdown: false },
        { title: "Branches", href: "#", hasDropdown: true },
        { title: "Media", href: "#", hasDropdown: true },
        { title: "Results", href: "#", hasDropdown: true },
        { title: "Download", href: "#", hasDropdown: true },
        { title: "Career", href: "#", hasDropdown: true },
        { title: "Contact Us", href: "/contact", hasDropdown: false },
        { title: "Online Exam", href: "/online-exam", hasDropdown: false },
    ];

    return (
        <div className="w-full font-['Outfit'] sticky top-0 z-50">
            {/* Top Bar - Dark Blue Section */}
            <div className="bg-[#0f172a] text-white py-2 px-4 hidden lg:block border-b border-gray-800">
                <div className="container mx-auto flex justify-between items-center">

                    {/* Contact Info (Left) */}
                    <div className="flex items-center space-x-6">
                        <a href="tel:+917360879262" className="flex items-center space-x-3 group cursor-pointer">
                            <div className="bg-red-600 p-2 rounded-full group-hover:bg-red-700 transition-colors duration-300">
                                <Phone size={18} className="text-white" />
                            </div>
                            <div className="flex flex-col leading-tight">
                                <span className="text-xs font-semibold text-gray-300 group-hover:text-white transition-colors">+91 73608 79262</span>
                                <span className="text-[10px] font-bold tracking-wider text-red-500">CALL TO US</span>
                            </div>
                        </a>

                        <a href="mailto:scsmdos@gmail.com" className="flex items-center space-x-3 group cursor-pointer">
                            <div className="bg-red-600 p-2 rounded-full group-hover:bg-red-700 transition-colors duration-300">
                                <Mail size={18} className="text-white" />
                            </div>
                            <div className="flex flex-col leading-tight">
                                <span className="text-xs font-semibold text-gray-300 group-hover:text-white transition-colors">scsmdos@gmail.com</span>
                                <span className="text-[10px] font-bold tracking-wider text-red-500">MAIL TO US</span>
                            </div>
                        </a>
                    </div>

                    {/* Action Buttons (Center) */}
                    <div className="flex items-center space-x-3">
                        {[
                            { title: "Online Verification", path: "/verification" },
                            { title: "Centre Enquiry", path: "/centre-enquiry" },
                            { title: "Student Enquiry", path: "/student-enquiry" }
                        ].map((btn, idx) => (
                            <Link
                                key={idx}
                                to={btn.path}
                                className="bg-red-600 hover:bg-white hover:text-red-600 text-white text-[11px] font-bold py-1.5 px-4 rounded-sm shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 uppercase tracking-wide"
                            >
                                {btn.title}
                            </Link>
                        ))}
                    </div>

                    {/* Social Icons (Right) */}
                    <div className="flex items-center space-x-2">
                        {[
                            { Icon: FaFacebook, url: 'https://www.facebook.com/profile.php?id=61585785444096' },
                            { Icon: FaInstagram, url: 'https://www.instagram.com/scsm.dos/' },
                            { Icon: FaYoutube, url: 'https://www.youtube.com/@scsmcomputerclasses' },
                            { Icon: FaLinkedin, url: 'https://www.linkedin.com/company/sampuran-computer-saksharta-mission/?viewAsMember=true' }
                        ].map(({ Icon, url }, idx) => (
                            <a
                                key={idx}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-gray-800 p-1.5 rounded-full text-white hover:bg-red-600 transition-all duration-300 hover:rotate-12"
                            >
                                <Icon size={14} />
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Navbar - White Section */}
            <div className={`bg-white transition-all duration-300 ${scrolled ? 'shadow-xl py-2' : 'shadow-md py-4'}`}>
                <div className="container mx-auto px-4 flex justify-between items-center">

                    {/* Brand / Logo */}
                    <div className="flex items-center space-x-3">
                        <Link to="/" className="flex flex-col items-center">
                            <img src={logo} alt="Logo" className="w-15 h-10" />
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-1">
                        {menuItems.map((item, index) => (
                            <div key={index} className="relative group">
                                {item.hasDropdown ? (
                                    <button
                                        className="flex items-center px-3 py-2 text-[13px] font-bold text-gray-700 hover:text-red-600 transition-colors uppercase tracking-tight"
                                    >
                                        {item.title}
                                        <ChevronDown size={12} className="ml-1 group-hover:rotate-180 transition-transform duration-300 text-gray-400 group-hover:text-red-600" />
                                    </button>
                                ) : (
                                    <Link
                                        to={item.href}
                                        className="flex items-center px-3 py-2 text-[13px] font-bold text-gray-700 hover:text-red-600 transition-colors uppercase tracking-tight"
                                    >
                                        {item.title}
                                    </Link>
                                )}

                                {/* Dropdown Menu */}
                                {item.hasDropdown && (
                                    <div className="absolute top-full left-0 w-56 bg-white border-t-4 border-red-600 shadow-2xl rounded-b-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 z-50">
                                        <ul className="py-2">
                                            {/* About Us Dropdown */}
                                            {item.title === "About Us" && (
                                                <>
                                                    <li className="px-5 py-3 hover:bg-gray-50 hover:pl-7 transition-all duration-200 cursor-pointer border-b border-gray-100 group/item">
                                                        <Link to="/about-scsm" className="text-sm font-medium text-gray-600 group-hover/item:text-red-600 flex items-center justify-between">
                                                            About SCSM
                                                            <span className="opacity-0 group-hover/item:opacity-100 text-red-600 text-xs">→</span>
                                                        </Link>
                                                    </li>
                                                    <li className="px-5 py-3 hover:bg-gray-50 hover:pl-7 transition-all duration-200 cursor-pointer border-b border-gray-100 group/item">
                                                        <Link to="/founder-chairman" className="text-sm font-medium text-gray-600 group-hover/item:text-red-600 flex items-center justify-between">
                                                            Founder & Chairman
                                                            <span className="opacity-0 group-hover/item:opacity-100 text-red-600 text-xs">→</span>
                                                        </Link>
                                                    </li>
                                                    <li className="px-5 py-3 hover:bg-gray-50 hover:pl-7 transition-all duration-200 cursor-pointer group/item">
                                                        <Link to="/mission-vision" className="text-sm font-medium text-gray-600 group-hover/item:text-red-600 flex items-center justify-between">
                                                            Mission & Vision
                                                            <span className="opacity-0 group-hover/item:opacity-100 text-red-600 text-xs">→</span>
                                                        </Link>
                                                    </li>
                                                </>
                                            )}

                                            {/* Courses Dropdown */}
                                            {item.title === "Courses" && (
                                                <>
                                                    <li className="px-5 py-3 hover:bg-gray-50 hover:pl-7 transition-all duration-200 cursor-pointer border-b border-gray-100 group/item">
                                                        <Link to="/it-training" className="text-sm font-medium text-gray-600 group-hover/item:text-red-600 flex items-center justify-between">
                                                            Computer & IT Training Center
                                                            <span className="opacity-0 group-hover/item:opacity-100 text-red-600 text-xs">→</span>
                                                        </Link>
                                                    </li>
                                                    <li className="px-5 py-3 hover:bg-gray-50 hover:pl-7 transition-all duration-200 cursor-pointer border-b border-gray-100 group/item">
                                                        <Link to="/typing-training" className="text-sm font-medium text-gray-600 group-hover/item:text-red-600 flex items-center justify-between">
                                                            Typing Training
                                                            <span className="opacity-0 group-hover/item:opacity-100 text-red-600 text-xs">→</span>
                                                        </Link>
                                                    </li>

                                                </>
                                            )}

                                            {/* Media Dropdown */}
                                            {item.title === "Media" && (
                                                <>
                                                    <li className="px-5 py-3 hover:bg-gray-50 hover:pl-7 transition-all duration-200 cursor-pointer group/item">
                                                        <Link to="/gallery" className="text-sm font-medium text-gray-600 group-hover/item:text-red-600 flex items-center justify-between">
                                                            Photo Gallery
                                                            <span className="opacity-0 group-hover/item:opacity-100 text-red-600 text-xs">→</span>
                                                        </Link>
                                                    </li>
                                                </>
                                            )}

                                            {/* Results Dropdown */}
                                            {item.title === "Results" && (
                                                <>
                                                    <li className="px-5 py-3 hover:bg-gray-50 hover:pl-7 transition-all duration-200 cursor-pointer group/item">
                                                        <Link to="/verification" className="text-sm font-medium text-gray-600 group-hover/item:text-red-600 flex items-center justify-between">
                                                            Online Verification
                                                            <span className="opacity-0 group-hover/item:opacity-100 text-red-600 text-xs">→</span>
                                                        </Link>
                                                    </li>
                                                </>
                                            )}

                                            {/* Download Dropdown */}
                                            {item.title === "Download" && (
                                                <>
                                                    <li className="px-5 py-3 hover:bg-gray-50 hover:pl-7 transition-all duration-200 cursor-pointer group/item">
                                                        <Link to="/download-admit-card" className="text-sm font-medium text-gray-600 group-hover/item:text-red-600 flex items-center justify-between">
                                                            Download Admit Card
                                                            <span className="opacity-0 group-hover/item:opacity-100 text-red-600 text-xs">→</span>
                                                        </Link>
                                                    </li>
                                                </>
                                            )}

                                            {/* Career Dropdown */}
                                            {item.title === "Career" && (
                                                <>
                                                    <li className="px-5 py-3 hover:bg-gray-50 hover:pl-7 transition-all duration-200 cursor-pointer group/item">
                                                        <Link to="/career-openings" className="text-sm font-medium text-gray-600 group-hover/item:text-red-600 flex items-center justify-between">
                                                            Current Opening
                                                            <span className="opacity-0 group-hover/item:opacity-100 text-red-600 text-xs">→</span>
                                                        </Link>
                                                    </li>
                                                </>
                                            )}

                                            {/* Generic/Branches Dropdown - Disabled as requested */}
                                            {item.title === "Branches" && (
                                                <li className="px-5 py-3 text-gray-400 italic text-xs">Coming Soon</li>
                                            )}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* Mobile Menu Button */}
                    <div className="lg:hidden">
                        <button
                            onClick={toggleMenu}
                            className="text-gray-800 hover:text-red-600 focus:outline-none p-2"
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation Drawer */}
                <div className={`lg:hidden bg-white border-t transition-all duration-500 overflow-y-auto ${isOpen ? 'max-h-[85vh] opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="flex flex-col p-4 space-y-1">
                        {menuItems.map((item, index) => (
                            <div key={index} className="border-b border-gray-100 last:border-0">
                                {item.hasDropdown ? (
                                    <button
                                        onClick={() => toggleDropdown(index)}
                                        className="flex justify-between items-center w-full py-3 text-left text-gray-800 font-bold hover:text-red-600"
                                    >
                                        <span className="text-sm">{item.title}</span>
                                        <ChevronDown size={14} className={`transition-transform duration-300 ${activeDropdown === index ? 'rotate-180 text-red-600' : 'text-gray-400'}`} />
                                    </button>
                                ) : (
                                    <Link
                                        to={item.href}
                                        onClick={() => setIsOpen(false)}
                                        className="block w-full py-3 text-left text-gray-800 font-bold hover:text-red-600 text-sm"
                                    >
                                        {item.title}
                                    </Link>
                                )}
                                {item.hasDropdown && (
                                    <div className={`pl-4 bg-gray-50/50 text-[13px] font-semibold text-gray-700 space-y-2 overflow-hidden transition-all duration-300 ${activeDropdown === index ? 'max-h-[400px] py-4 border-l-2 border-red-600 ml-2' : 'max-h-0'}`}>
                                        {item.title === "About Us" && (
                                            <>
                                                <Link to="/about-scsm" onClick={() => setIsOpen(false)} className="block py-1 hover:text-red-600 transition-colors">About SCSM</Link>
                                                <Link to="/founder-chairman" onClick={() => setIsOpen(false)} className="block py-1 hover:text-red-600 transition-colors">Founder & Chairman</Link>
                                                <Link to="/mission-vision" onClick={() => setIsOpen(false)} className="block py-1 hover:text-red-600 transition-colors">Mission & Vision</Link>
                                            </>
                                        )}
                                        {item.title === "Courses" && (
                                            <>
                                                <Link to="/it-training" onClick={() => setIsOpen(false)} className="block py-1 hover:text-red-600 transition-colors">Computer & IT Training Center</Link>
                                                <Link to="/typing-training" onClick={() => setIsOpen(false)} className="block py-1 hover:text-red-600 transition-colors">Typing Training</Link>
                                            </>
                                        )}
                                        {item.title === "Media" && (
                                            <Link to="/gallery" onClick={() => setIsOpen(false)} className="block py-1 hover:text-red-600 transition-colors">Photo Gallery</Link>
                                        )}
                                        {item.title === "Results" && (
                                            <Link to="/verification" onClick={() => setIsOpen(false)} className="block py-1 hover:text-red-600 transition-colors">Online Verification</Link>
                                        )}
                                        {item.title === "Download" && (
                                            <Link to="/download-admit-card" onClick={() => setIsOpen(false)} className="block py-1 hover:text-red-600 transition-colors">Download Admit Card</Link>
                                        )}
                                        {item.title === "Career" && (
                                            <Link to="/career-openings" onClick={() => setIsOpen(false)} className="block py-1 hover:text-red-600 transition-colors">Current Opening</Link>
                                        )}
                                        {item.title === "Branches" && (
                                            <div className="py-1 text-gray-400 italic">Coming soon...</div>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                        <div className="pt-6 grid grid-cols-2 gap-3">
                            {[
                                { title: "Verification", path: "/verification" },
                                { title: "Enquiry", path: "/student-enquiry" }
                            ].map((btn, idx) => (
                                <Link
                                    key={idx}
                                    to={btn.path}
                                    onClick={() => setIsOpen(false)}
                                    className="bg-[#0f172a] hover:bg-red-600 text-white text-[11px] font-black py-3 px-2 rounded-lg text-center shadow-lg uppercase transition-colors"
                                >
                                    {btn.title}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
