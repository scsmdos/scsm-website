import React from 'react';
import { BookOpen, Monitor, Award, BarChart, ArrowRight, Laptop, Calculator, Keyboard } from 'lucide-react';
import { Link } from 'react-router-dom';

const CourseSection = () => {
    const courses = [
        {
            id: "01",
            slug: "adca",
            title: "ADCA",
            fullname: "Advance Diploma in Computer Application",
            description: "A complete professional course covering Office, DTP, Tally, and Web basics.",
            duration: "1 Year Courses",
            icon: Monitor,
            delay: "0"
        },
        {
            id: "02",
            slug: "dca",
            title: "DCA",
            fullname: "Diploma in Computer Application",
            description: "Master the fundamentals of computer handling, MS Office, and Internet skills.",
            duration: "6 Months Courses",
            icon: Laptop,
            delay: "100"
        },
        {
            id: "03",
            slug: "tally",
            title: "Tally Prime",
            fullname: "Tally Prime with GST",
            description: "Professional accounting training with GST, Inventory, and Payroll management.",
            duration: "3 Months Courses",
            icon: Calculator,
            delay: "200"
        },
        {
            id: "04",
            slug: "typing",
            title: "Typing",
            fullname: "Hindi & English Typing",
            description: "Improve your typing speed and accuracy for government and private sector jobs.",
            duration: "3 Months Courses",
            icon: Keyboard,
            delay: "300"
        }
    ];

    return (
        <div className="w-full py-24 bg-gray-50 font-['Outfit']">
            <div className="container mx-auto px-4">

                {/* Section Heading */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-blue-900 uppercase tracking-wide">
                        What Do You Want To <span className="text-red-600">Study?</span>
                    </h2>
                    <div className="w-24 h-1.5 bg-red-600 mx-auto mt-5 rounded-full"></div>
                    <p className="mt-4 text-gray-500 max-w-2xl mx-auto text-lg">
                        Choose from our wide range of industry-leading courses designed to help you build a successful tech career.
                    </p>
                </div>

                {/* Courses Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {courses.map((course, index) => (
                        <div
                            key={index}
                            className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 ease-out transform hover:-translate-y-3 overflow-hidden border border-gray-100"
                            style={{ animationDelay: `${course.delay}ms` }}
                        >
                            {/* Hover Background overlay */}
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-0"></div>

                            {/* Background Number */}
                            <div className="absolute top-2 right-4 text-7xl font-black text-gray-100/50 z-0 select-none group-hover:text-white/10 transition-colors duration-500">
                                {course.id}
                            </div>

                            {/* Content Container */}
                            <div className="relative z-10 flex flex-col items-center">

                                {/* Icon with Flip Animation */}
                                <div className="mb-8 p-1 rounded-full border-2 border-dashed border-red-200 group-hover:border-white/30 transition-colors duration-500">
                                    <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center shadow-sm group-hover:bg-white transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                                        <course.icon size={36} className="text-red-600 transition-colors duration-300" />
                                    </div>
                                </div>

                                {/* Text Content */}
                                <div className="text-center">
                                    <h3 className="text-2xl font-bold text-blue-900 mb-4 group-hover:text-white transition-colors duration-300">
                                        {course.title}
                                    </h3>
                                    <div className="w-12 h-1 bg-red-600 mx-auto mb-5 rounded-full group-hover:bg-white transition-colors duration-300"></div>

                                    <p className="text-gray-500 text-sm leading-relaxed mb-6 min-h-[60px] group-hover:text-blue-100 transition-colors duration-300">
                                        {course.description}
                                    </p>

                                    <div className="inline-block px-4 py-1.5 rounded-full bg-red-100 text-red-700 text-xs font-bold uppercase tracking-wider mb-6 group-hover:bg-white/20 group-hover:text-white transition-all duration-300">
                                        {course.duration}
                                    </div>

                                    <Link to={`/course/${course.slug}`} className="flex items-center justify-center space-x-2 text-sm font-bold text-gray-400 group-hover:text-yellow-400 transition-colors mx-auto uppercase tracking-widest group-hover:tracking-[0.2em] duration-300">
                                        <span>Read More</span>
                                        <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-300" />
                                    </Link>
                                </div>
                            </div>

                            {/* Bottom Border Accent */}
                            <div className="absolute bottom-0 left-0 w-full h-1 bg-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-20"></div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CourseSection;
