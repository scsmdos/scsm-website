
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Clock, Award, BookOpen, ArrowLeft, Send, Monitor, Code, ShieldCheck, ChevronRight, Star, Users, Briefcase, GraduationCap, LayoutPanelLeft, ShieldAlert, XCircle, RefreshCw } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EnrollModal from '../components/EnrollModal';
import Adca from '../assets/adcaCourse.png';
import Dca from '../assets/dcaCourse.png';
import Tally from '../assets/tallyCourse.png';
import Dtp from '../assets/dtpCourse.png';
import Fttp from '../assets/fttpCourse.png';
import Dttp from '../assets/dttpCourse.png';
import EnglishTyping from '../assets/englishTyping.png'
import HindiTyping from '../assets/hindiTyping.png'

const courseData = {
    adca: {
        title: "ADCA",
        fullname: "Advance Diploma in Computer Application",
        duration: "1 Year",
        fees: "Contact Office for Details",
        rating: 4.9,
        reviews: "2.4k+",
        enrolled: "8,900+",
        successRate: "95%",
        description: "A comprehensive 1-year diploma program designed to provide students with advanced computer skills required for professional environments. This course covers everything from basic computer handling to advanced accounting and designing.",
        skills: ["Advanced MS Office", "Tally Prime with GST", "Graphic Designing", "Web Basics", "Financial Accounting"],
        careers: ["Accountant", "Office Manager", "Graphic Designer", "Computer Operator", "Data Entry Specialist"],
        modules: [
            {
                name: "Semester 1: Fundamentals & Office",
                topics: ["Computer Fundamentals & OS", "MS Word (Advanced)", "MS Excel (Data Entry & Formulas)", "MS PowerPoint (Presentations)", "Internet & Email Management"]
            },
            {
                name: "Semester 2: Accounting & Design",
                topics: ["Tally Prime with GST", "Voucher Entry & Payroll", "Adobe Photoshop", "CorelDraw (Vector Design)", "HTML & Web Basics", "Project Work"]
            }
        ],
        image: Adca
    },
    dca: {
        title: "DCA",
        fullname: "Diploma in Computer Application",
        duration: "6 Months",
        fees: "Contact Office for Details",
        rating: 4.8,
        reviews: "1.8k+",
        enrolled: "6,200+",
        successRate: "92%",
        description: "A fundamental 6-month course empowering students with essential computer knowledge and office automation tools. Perfect for beginners and students seeking quick skill enhancement.",
        skills: ["Windows Basics", "Office Automation", "Internet Research", "Database Entry"],
        careers: ["Back Office Executive", "Front Desk Manager", "Customer Support", "Personal Assistant"],
        modules: [
            {
                name: "Basic Computing",
                topics: ["Introduction to Computers", "Windows OS Handling", "Hardware Basics", "Typing Fundamentals"]
            },
            {
                name: "Office Automation",
                topics: ["MS-Office Package", "Spreadsheet Management", "Database Concepts", "Internet Browsing & Security"]
            }
        ],
        image: Dca
    },
    tally: {
        title: "Tally Prime",
        fullname: "Tally Prime with GST",
        duration: "3 Months",
        fees: "Contact Office for Details",
        rating: 4.9,
        reviews: "950+",
        enrolled: "3,500+",
        successRate: "98%",
        description: "Expert-level training in computer-based accounting, inventory management, and taxation using Tally Prime. Gain hands-on experience with real-world accounting scenarios.",
        skills: ["GST Compliance", "Inventory Control", "Payroll Management", "TDS/TCS Filing", "Balance Sheet Finalization"],
        careers: ["Professional Accountant", "GST Consultant", "Audit Assistant", "Junior Account Executive"],
        modules: [
            {
                name: "Accounting Foundations",
                topics: ["Accounting Principles", "Voucher Entries", "Ledger Management", "Bank Reconciliation"]
            },
            {
                name: "Taxation & Compliance",
                topics: ["GST (CGST, SGST, IGST)", "GST Returns Filing", "Inventory Management", "Payroll & TDS Management"]
            }
        ],
        image: Tally
    },
    'english-typing': {
        title: "English Typing",
        fullname: "Master Computer English Typing",
        duration: "3-6 Months",
        fees: "Contact Office for Details",
        rating: 4.7,
        reviews: "1.2k+",
        enrolled: "4,800+",
        successRate: "90%",
        description: "Professional English typing course designed to achieve high speed and accuracy. Covers touch typing techniques, speed building, and accuracy drills using scientific methods.",
        skills: ["Touch Typing Technique", "Speed (40+ WPM)", "Accuracy Evaluation", "Scientific Finger Placement"],
        careers: ["LDC (Lower Division Clerk)", "Stenographer", "Data Entry Operator", "Online Transcriber"],
        modules: [
            {
                name: "Basic Techniques",
                topics: ["Scientific Finger Placement", "Home Row Mastery", "Top & Bottom Row Practice", "Num-pad Expert Training"]
            },
            {
                name: "Speed & Accuracy",
                topics: ["Capitalization & Symbols", "Speed Building Drills", "Accuracy Evaluation", "Real-time Typing Tests", "Certification Preparation"]
            }
        ],
        image: EnglishTyping
    },
    'hindi-typing': {
        title: "Hindi Typing",
        fullname: "Professional Hindi Typing (Remington/GAIL)",
        duration: "3-6 Months",
        fees: "Contact Office for Details",
        rating: 4.8,
        reviews: "800+",
        enrolled: "2,900+",
        successRate: "88%",
        description: "Master Hindi typing in various layouts including Kruti Dev and Mangal. Essential for government and official documentation in Hindi speaking regions.",
        skills: ["Kruti Dev Proficiency", "Mangal Inscript Layout", "Official Hindi Drafting", "Unicode Font Handling"],
        careers: ["Court Clerk", "Hindi Translator Assistant", "Public Sector Typist", "Block Level Operator"],
        modules: [
            {
                name: "Hindi Keyboard Layouts",
                topics: ["Kruti Dev Font Mastery", "Mangal Inscript Layout", "Remington (GAIL) Layout", "Special Characters in Hindi"]
            },
            {
                name: "Official Drafting",
                topics: ["Hindi Letter Writing", "Document Formatting", "Speed Excellence Drills", "Official Typing Tests"]
            }
        ],
        image: HindiTyping
    },
    dtp: {
        title: "DTP",
        fullname: "Desktop Publishing",
        duration: "3 Months",
        rating: 4.9,
        reviews: "1.1k+",
        enrolled: "4,200+",
        successRate: "94%",
        fees: "Contact Office for Details",
        description: "Learn professional graphic designing and document layout techniques using industry-standard tools. Transform your creative ideas into high-quality print and digital media.",
        skills: ["Photoshop Editing", "Vector Graphics", "Creative Logo Design", "Print Labelling", "Color Grading"],
        careers: ["Graphic Designer", "UI Designer", "Printing Press Manager", "Social Media Poster Creative"],
        modules: [
            {
                name: "Vector Graphics & Image Editing",
                topics: ["CorelDraw (Advanced Design)", "Adobe Photoshop (Retouching)", "Color Theory & Typography", "Logo & Banner Design"]
            },
            {
                name: "Layout & Print Technology",
                topics: ["Adobe PageMaker", "QuarkXPress Basics", "Digital Printing Process", "Binding & Finishing Techniques"]
            }
        ],
        image: Dtp
    },
    fttp: {
        title: "Soft Skills",
        fullname: "Soft Skills Practice (YKP Prep)",
        duration: "20 Days Course Valid",
        rating: 4.8,
        reviews: "500+",
        enrolled: "1,500+ bought",
        successRate: "98%",
        fees: "₹9",
        description: "Specialized practice course for Yuva Kushal Program (YKP) aspirants. Master the KYP final exam curriculum with extensive practice sets and soft skills training. Validity: 20 Days.",
        skills: ["KYP Exam Prep", "Professional Etiquette", "Workplace Communication", "30 Exams Access"],
        careers: ["KYP Certified Professional", "Office Assistant", "Customer Support", "Team Coordinator"],
        modules: [
            {
                name: "Exam Preparation",
                topics: ["KYP Mock Tests", "Soft Skills Scenario Based Q&A", "Time Management for Exams", "Online Exam Interface Training"]
            },
            {
                name: "Professional Development",
                topics: ["Interview Readiness", "Workplace Behavior", "Self Presentation", "Business Communication"]
            }
        ],
        image: Fttp
    },
    dttp: {
        title: "Comm. Skills",
        fullname: "Communication Skills Practice (YKP Prep)",
        duration: "20 Days Course Valid",
        rating: 4.9,
        reviews: "600+",
        enrolled: "1,800+ bought",
        successRate: "95%",
        fees: "₹9",
        description: "Comprehensive communication training for KYP exams. Enhance your English grammar, listening comprehension, and verbal ability to clear the KYP certification with high marks. Validity: 20 Days.",
        skills: ["English Grammar", "Listening Comprehension", "Reading Skills", "30 Exams Access"],
        careers: ["Communication Trainer", "BPO Executive", "Front Desk Officer", "English Lab Assistant"],
        modules: [
            {
                name: "English Proficiency",
                topics: ["Grammar Fundamentals", "Reading Comprehension Drills", "Listening Skills Tests", "Vocabulary Building"]
            },
            {
                name: "Communication Mastery",
                topics: ["Spoken English Practice", "Pronunciation Correction", "Public Speaking", "Corporate Communication"]
            }
        ],
        image: Dttp
    },
    webdesign: {
        title: "Web Designing",
        fullname: "Full Stack Frontend Development",
        duration: "6 Months",
        rating: 4.7,
        reviews: "750+",
        enrolled: "2,200+",
        successRate: "85%",
        fees: "Contact Office for Details",
        description: "Craft beautiful and responsive user interfaces. This program covers the complete journey of a web designer, from UI/UX principles to building interactive web applications.",
        skills: ["HTML5/CSS3 Mastery", "Responsive Design", "JavaScript Logic", "Tailwind/Modern UI", "React Basics"],
        careers: ["Frontend Developer", "Web Designer", "Freelance Developer", "UX/UI Associate"],
        modules: [
            {
                name: "Design & Structure",
                topics: ["UI/UX Design with Figma", "HTML5 Semantic Structure", "CSS3 Advanced Styling", "Responsive Media Queries"]
            },
            {
                name: "Interactivity & Deployment",
                topics: ["JavaScript Fundamentals", "jQuery & Animation Libraries", "Git & GitHub Basics", "Hosting & Domain Management"]
            }
        ],
        image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=1350&q=80"
    }
};

const CourseDetails = () => {
    const { slug } = useParams();
    const course = courseData[slug];
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [paymentProcessing, setPaymentProcessing] = useState(false);

    const [showPaymentForm, setShowPaymentForm] = useState(false);
    const [registrant, setRegistrant] = useState({
        name: '',
        mobile: '',
        email: '',
        centerName: ''
    });

    const loadCashfree = () => {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://sdk.cashfree.com/js/v3/cashfree.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

    const handlePayment = async () => {
        if (!registrant.name || !registrant.mobile || !registrant.email || !registrant.centerName) {
            alert("Please fill all details before payment.");
            return;
        }

        setPaymentProcessing(true);
        const isLoaded = await loadCashfree();
        if (!isLoaded) {
            alert('Payment SDK failed to load. Check internet connection.');
            setPaymentProcessing(false);
            return;
        }

        const cashfree = new window.Cashfree({ mode: "production" });

        try {
            // Save pending user to LOCAL STORAGE so we can pick it up after redirect
            localStorage.setItem('pending_exam_user', JSON.stringify({
                ...registrant,
                slug: slug, // currently selected course
                date: new Date()
            }));

            // Call Backend (Relative Path for Proxy)
            const BACKEND_URL = `${API_BASE_URL}/api/create-order`;
            // Redirect to Online Exam Page with Course ID
            const returnUrl = window.location.origin + "/online-exam?status=success&order_id={order_id}&course_id=" + slug;

            const response = await fetch(BACKEND_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    customerId: registrant.mobile, // Use mobile as ID
                    customerName: registrant.name,
                    customerPhone: registrant.mobile,
                    customerEmail: registrant.email,
                    orderAmount: 9.00,
                    returnUrl: returnUrl,
                    courseId: slug, // Adding courseID to backend payload
                    centerName: registrant.centerName // Adding centerName
                })
            });

            if (!response.ok) throw new Error("Backend Error");

            const data = await response.json();
            if (data.payment_session_id) {
                cashfree.checkout({ paymentSessionId: data.payment_session_id });
            } else {
                alert("Could not initiate payment. Try again.");
                setPaymentProcessing(false);
            }
        } catch (e) {
            console.error(e);
            alert("Payment initialization failed.");
            setPaymentProcessing(false);
        }
    };

    if (!course) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4">
                <h1 className="text-4xl font-bold text-gray-800 mb-4">Course Not Found</h1>
                <Link to="/" className="text-blue-600 hover:underline flex items-center">
                    <ArrowLeft size={16} className="mr-2" /> Back to Home
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white font-['Outfit']">
            <Navbar />

            {/* UDEMY STYLE HEADER (Dark Banner) */}
            <div className="bg-[#1c1d1f] text-white py-8 md:py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl">
                        {/* Breadcrumbs */}
                        <div className="flex items-center space-x-2 text-blue-400 text-[10px] md:text-sm font-bold mb-4 md:mb-6 uppercase tracking-wider">
                            <Link to="/" className="hover:text-white transition-colors">Home</Link>
                            <ChevronRight size={12} />
                            <Link to="/it-training" className="hover:text-white transition-colors">Courses</Link>
                            <ChevronRight size={12} />
                            <span className="text-gray-400 truncate max-w-[150px] md:max-w-none">{course.title}</span>
                        </div>

                        <h1 className="text-2xl md:text-5xl font-black mb-4 leading-tight">Ultimate {course.fullname} Masterclass</h1>
                        <p className="text-sm md:text-xl text-gray-300 mb-6 font-medium leading-relaxed max-w-2xl">
                            {course.description.split('.')[0]}. Master in-demand skills and launch your professional career today.
                        </p>

                        {/* Ranking & Stats Badge */}
                        <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-8">
                            <div className="bg-[#eceb98] text-[#3d3c0a] px-2 py-0.5 md:px-3 md:py-1 text-[10px] md:text-xs font-black uppercase rounded-sm">Bestseller</div>
                            <div className="flex items-center space-x-1 text-[#f3ca8c] font-black text-sm md:text-base">
                                <span>{course.rating}</span>
                                <div className="flex">
                                    {[1, 2, 3, 4, 5].map(i => <Star key={i} size={i === 5 ? 12 : 14} fill={i === 5 ? "none" : "currentColor"} className={i === 5 ? "text-gray-400" : ""} />)}
                                </div>
                            </div>
                            <Link to="#" className="text-blue-400 text-xs md:text-sm font-bold underline decoration-blue-400 underline-offset-4">({course.reviews} ratings)</Link>
                            <span className="text-xs md:text-sm font-bold">{course.enrolled} learners enrolled</span>
                        </div>

                        <div className="flex items-center space-x-4 text-[10px] md:text-sm font-bold text-gray-300">
                            <div className="flex items-center gap-1.5">
                                <ShieldAlert size={14} className="text-red-500" />
                                <span>updated 12/2025</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Monitor size={14} />
                                <span>Hindi & English</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* MAIN CONTENT GRID */}
            <div className="container mx-auto px-4 py-8 md:py-12">
                <div className="flex flex-col lg:flex-row gap-8 md:gap-12">

                    {/* Right Sticky Sidebar (Enrollment) - Now on TOP on mobile */}
                    <div className="w-full lg:w-1/3 order-1 lg:order-2">
                        <div className="lg:sticky lg:top-28 space-y-6 md:space-y-8 max-w-md mx-auto lg:max-w-none">
                            <div className="bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden transform hover:-translate-y-1 transition-all duration-300">
                                {/* Preview Image */}
                                <div className="relative aspect-video group cursor-pointer shadow-inner bg-gray-100">
                                    <img src={course.image} alt={course.title} className="w-full h-full object-contain p-2" />
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center shadow-2xl">
                                            <ChevronRight size={24} className="text-[#1c1d1f] ml-1 md:size-32" />
                                        </div>
                                    </div>
                                    <div className="absolute bottom-4 left-0 w-full text-center">
                                        <span className="text-white font-black text-[10px] md:text-sm uppercase tracking-widest drop-shadow-lg">Preview this course</span>
                                    </div>
                                </div>

                                {/* Action Card */}
                                <div className="p-6 md:p-8 space-y-4 md:space-y-6">
                                    <div className="flex items-center justify-between">
                                        <div className="flex flex-col">
                                            <span className="text-2xl md:text-3xl font-black text-[#1c1d1f]">
                                                {course.fees && course.fees !== 'Contact Office for Details' ? course.fees : 'Free / Contact'}
                                            </span>
                                            {(slug === 'fttp' || slug === 'dttp') && <span className="text-xs font-bold text-red-500 bg-red-50 px-2 py-1 rounded inline-block mt-1 w-fit">Limited Time Offer</span>}
                                            {course.fees !== 'Contact Office for Details' && <span className="text-[10px] text-gray-400 line-through mt-1">₹ 4,999</span>}
                                        </div>
                                        <span className="bg-green-100 text-green-700 font-bold px-3 py-1 rounded-full text-[10px] md:text-xs animate-pulse">Registration Open</span>
                                    </div>

                                    <div className="space-y-3">
                                        <button
                                            onClick={() => {
                                                if (slug === 'fttp' || slug === 'dttp') {
                                                    setShowPaymentForm(true); // Open Form instead of direct Payment
                                                } else {
                                                    setIsModalOpen(true);
                                                }
                                            }}
                                            disabled={paymentProcessing}
                                            className="w-full py-3 md:py-4 bg-red-600 hover:bg-red-700 text-white font-black text-sm md:text-lg rounded-sm transition-all shadow-xl shadow-red-100 active:scale-95 uppercase flex justify-center items-center"
                                        >
                                            {paymentProcessing ? (
                                                <>Processing <RefreshCw className="animate-spin ml-2" size={16} /></>
                                            ) : (
                                                (slug === 'fttp' || slug === 'dttp') ? 'Start Exam Preparation' : 'Enrol Now'
                                            )}
                                        </button>
                                        <p className="text-center text-[9px] md:text-[10px] text-gray-500 font-bold uppercase tracking-tighter">Verified by SCSM Educational Board</p>
                                    </div>

                                    <div className="pt-4 md:pt-6 border-t border-gray-100 space-y-3 md:space-y-4">
                                        <h4 className="font-bold text-[#1c1d1f] text-xs md:text-sm uppercase mb-2 md:mb-4 tracking-wider">This course includes:</h4>
                                        <div className="grid grid-cols-1 gap-2 md:gap-3">
                                            {[
                                                { icon: Clock, text: `${course.duration} Duration` },
                                                { icon: ShieldCheck, text: "Govt. Verified Certificate" },
                                                { icon: Users, text: `${course.enrolled}` },
                                                { icon: Award, text: `${course.successRate} Success Rate` }
                                            ].filter(item => {
                                                if (slug === 'fttp' || slug === 'dttp') {
                                                    return item.text !== "Govt. Verified Certificate";
                                                }
                                                return true;
                                            }).map((item, i) => (
                                                <div key={i} className="flex items-center gap-3 text-gray-600">
                                                    <item.icon size={16} className="text-gray-400 group-hover:text-blue-500" />
                                                    <span className="text-xs md:text-sm font-medium">{item.text}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Left Content (Details) - Order 2 on mobile */}
                    <div className="w-full lg:w-2/3 space-y-10 md:space-y-12 order-2 lg:order-1">

                        {/* What you'll learn */}
                        <section className="border border-gray-200 p-6 md:p-8 rounded-sm bg-white shadow-sm">
                            <h2 className="text-xl md:text-2xl font-black text-[#1c1d1f] mb-6 md:mb-8">What you'll learn</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 md:gap-y-4">
                                {course.skills.map((skill, idx) => (
                                    <div key={idx} className="flex items-start gap-3">
                                        <CheckCircle size={16} className="text-[#1c1d1f] shrink-0 mt-1" />
                                        <span className="text-[#2d2f31] text-xs md:text-base leading-tight md:leading-normal">{skill}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Course Content */}
                        <section>
                            <h2 className="text-xl md:text-2xl font-black text-[#1c1d1f] mb-4 md:mb-6 flex items-center gap-3 uppercase tracking-tight">
                                <LayoutPanelLeft size={24} className="text-blue-600" />
                                Curriculum Details
                            </h2>
                            <div className="space-y-3 md:space-y-4">
                                {course.modules.map((module, idx) => (
                                    <div key={idx} className="border border-gray-200 rounded-lg overflow-hidden transition-all hover:border-blue-300 group/module">
                                        <div className="bg-gray-50 px-4 md:px-6 py-3 md:py-4 flex items-center justify-between cursor-pointer group-hover/module:bg-white transition-colors">
                                            <div className="flex items-center gap-3 md:gap-4">
                                                <ChevronRight size={16} className="text-gray-400 group-hover/module:text-blue-600 transition-transform group-hover/module:rotate-90" />
                                                <h3 className="font-bold text-sm md:text-base text-[#1c1d1f]">{module.name}</h3>
                                            </div>
                                            <span className="text-[9px] md:text-xs font-black text-blue-600 bg-blue-50 px-2 py-0.5 md:py-1 rounded tracking-widest">{module.topics.length} TOPICS</span>
                                        </div>
                                        <div className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 bg-white border-t border-gray-100">
                                            {module.topics.map((topic, i) => (
                                                <div key={i} className="flex items-center gap-2 group/topic">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover/topic:bg-blue-600 transition-colors"></div>
                                                    <span className="text-xs font-medium text-gray-600 group-hover/topic:text-[#1c1d1f]">{topic}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Career Section */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                            <section className="bg-blue-50/30 p-6 md:p-8 rounded-2xl border border-blue-100 flex flex-col h-full">
                                <h3 className="text-lg md:text-xl font-black text-blue-900 mb-4 md:mb-6 flex items-center gap-2 uppercase tracking-tight">
                                    <GraduationCap className="text-blue-600" size={20} /> Skills Gained
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {course.skills.map((skill, i) => (
                                        <span key={i} className="bg-white px-3 py-1.5 rounded-lg text-[10px] md:text-xs font-bold text-gray-600 shadow-sm border border-gray-50 hover:text-blue-600 transition-colors">
                                            #{skill.replace(/\s+/g, '')}
                                        </span>
                                    ))}
                                </div>
                            </section>

                            <section className="bg-red-50/30 p-6 md:p-8 rounded-2xl border border-red-100 flex flex-col h-full">
                                <h3 className="text-lg md:text-xl font-black text-red-900 mb-4 md:mb-6 flex items-center gap-2 uppercase tracking-tight">
                                    <Briefcase className="text-red-600" size={20} /> Career Paths
                                </h3>
                                <div className="space-y-2 md:space-y-3">
                                    {course.careers.map((career, i) => (
                                        <div key={i} className="flex items-center gap-3 bg-white p-2 md:p-3 rounded-lg border border-gray-50 shadow-sm group/career">
                                            <div className="w-1.5 h-1.5 rounded-full bg-red-400 group-hover/career:scale-125 transition-transform"></div>
                                            <span className="font-bold text-xs md:text-sm text-gray-700">{career}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>

                        {/* Student Reviews - HORIZONTAL SCROLL on mobile */}
                        <section className="pt-8 md:pt-12 border-t border-gray-200">
                            <h2 className="text-xl md:text-2xl font-black text-[#1c1d1f] mb-6 md:mb-8">Student Success Stories</h2>
                            <div className="flex overflow-x-auto pb-6 md:grid md:grid-cols-2 gap-4 md:gap-6 snap-x snap-mandatory hide-scrollbar group">
                                {(slug === 'fttp' || slug === 'dttp' ? [
                                    { name: "Amit Verma", role: "Soft Skills (YKP)", review: "The exam practice sets are exactly what I needed for KYP. I passed with 'A' grade thanks to the daily mock tests.", rating: 5, date: "1 week ago" },
                                    { name: "Sneha Roy", role: "Comm. Practice", review: "My English score improved drastically. The listening comprehension exercises are very helpful for the final exam.", rating: 5, date: "2 weeks ago" },
                                    { name: "Rohan Das", role: "Soft Skills", review: "Very affordable price for such good content. The 20-day validity is enough to complete all 30 sets.", rating: 5, date: "3 days ago" },
                                    { name: "Pooja Singh", role: "YKP Aspirant", review: "I was failing in internal exams, but after this course, I understood the pattern and cleared my certification easily.", rating: 5, date: "1 month ago" }
                                ] : [
                                    { name: "Rahul Kumar", role: "ADCA (Self Employed)", review: "The practical approach at SCSM is amazing. I opened my own CSC center after this course and now I earn well. Faculty here is very supportive.", rating: 5, date: "2 months ago" },
                                    { name: "Priya Gupta", role: "Tally (Accountant)", review: "Life changing experience. The faculty explains every GST concept clearly with real bills. I got placed in a CA firm immediately.", rating: 5, date: "3 months ago" },
                                    { name: "Vikash Sharma", role: "DCA (Data Entry)", review: "Best computer institute in the area. The lab facility is excellent and fees are very reasonable for students.", rating: 5, date: "1 month ago" },
                                    { name: "Anjali Kumari", role: "Typing (Govt Clerk)", review: "My typing speed increased from 15 to 45 WPM in just 3 months. Highly recommended for any computer job aspirants.", rating: 5, date: "4 months ago" }
                                ]).map((rev, i) => (
                                    <div key={i} className="min-w-[280px] md:min-w-0 snap-center bg-white border border-gray-100 p-5 md:p-6 rounded-2xl shadow-md hover:shadow-xl transition-all relative overflow-hidden flex flex-col justify-between">
                                        <div className="relative z-10">
                                            <div className="flex justify-between items-start mb-4">
                                                <div className="flex text-yellow-400 space-x-0.5">
                                                    {[1, 2, 3, 4, 5].map(s => <Star key={s} size={12} fill="currentColor" />)}
                                                </div>
                                                <span className="text-[9px] text-gray-400 font-bold">{rev.date}</span>
                                            </div>
                                            <p className="text-gray-600 italic text-xs md:text-sm mb-6 leading-relaxed font-medium">"{rev.review}"</p>
                                        </div>
                                        <div className="flex items-center gap-3 pt-4 border-t border-gray-50 relative z-10">
                                            <div className="w-8 h-8 rounded-full bg-linear-to-br from-blue-600 to-blue-900 flex items-center justify-center text-white text-xs font-black ring-2 ring-blue-50">{rev.name[0]}</div>
                                            <div>
                                                <h5 className="font-extrabold text-xs text-[#1c1d1f] leading-none mb-1">{rev.name}</h5>
                                                <p className="text-[9px] font-black text-blue-600 uppercase tracking-tighter">{rev.role}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="flex md:hidden justify-center items-center gap-1 mt-2">
                                <div className="w-4 h-1 bg-blue-600 rounded-full"></div>
                                <div className="w-1.5 h-1 bg-gray-300 rounded-full"></div>
                                <div className="w-1.5 h-1 bg-gray-300 rounded-full"></div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>

            <Footer />
            <EnrollModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                selectedCourse={course.title}
            />

            {/* Payment Details Form Modal */}
            {showPaymentForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
                        <div className="bg-[#1c1d1f] p-4 flex justify-between items-center text-white">
                            <h3 className="font-bold text-lg">Secure Enrollment</h3>
                            <button onClick={() => setShowPaymentForm(false)} className="hover:text-red-400"><XCircle size={24} /></button>
                        </div>
                        <div className="p-6 space-y-4">
                            <p className="text-sm text-gray-500 mb-2">Enter your details to generate your exam pass. (These will be used for login)</p>

                            <div>
                                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Full Name</label>
                                <input type="text" required className="w-full p-3 border rounded-lg font-bold" placeholder="Your Name"
                                    value={registrant.name} onChange={e => setRegistrant({ ...registrant, name: e.target.value })} />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Mobile Number</label>
                                <input type="tel" required maxLength="10" className="w-full p-3 border rounded-lg font-bold" placeholder="10 Digit Mobile"
                                    value={registrant.mobile} onChange={e => setRegistrant({ ...registrant, mobile: e.target.value })} />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Email ID (Very Important for Login)</label>
                                <input type="email" required className="w-full p-3 border rounded-lg font-bold" placeholder="example@gmail.com"
                                    value={registrant.email} onChange={e => setRegistrant({ ...registrant, email: e.target.value })} />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Center Name</label>
                                <input type="text" required className="w-full p-3 border rounded-lg font-bold" placeholder="SDC Center Name"
                                    value={registrant.centerName} onChange={e => setRegistrant({ ...registrant, centerName: e.target.value })} />
                            </div>

                            <button onClick={handlePayment} disabled={paymentProcessing}
                                className="w-full py-4 bg-green-600 hover:bg-green-700 text-white font-black rounded-lg shadow-lg uppercase tracking-widest mt-4">
                                {paymentProcessing ? 'Processing...' : `Pay ₹${course.fees} & Start`}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CourseDetails;
