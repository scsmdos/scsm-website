import React, { useState, useMemo, useEffect } from 'react';
import { X, ZoomIn, Image as ImageIcon, LayoutGrid, Award, Monitor, Users, Filter } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import image1 from '../assets/gallery/GalleryImage1.jpeg'
import image2 from '../assets/gallery/GelleryImage2.webp'
import image3 from '../assets/gallery/GalleryImage3.jpeg'
import image4 from '../assets/gallery/GalleryImage4.jpeg'
import image5 from '../assets/gallery/GalleryImage5.jpeg'
import image6 from '../assets/gallery/GalleryImage6.jpeg'
import image7 from '../assets/gallery/GalleryImage7.jpeg'
import image8 from '../assets/gallery/GalleryImage8.jpeg'
import image9 from '../assets/gallery/GalleryImage9.jpeg'
import image10 from '../assets/gallery/GalleryImage10.jpeg'
import image11 from '../assets/gallery/GalleryImage11.jpeg'
import image12 from '../assets/gallery/GalleryImage12.jpeg'
import image13 from '../assets/gallery/GalleryImage13.jpeg'
import image14 from '../assets/gallery/GalleryImage14.jpeg'
import image15 from '../assets/gallery/GalleryImage15.jpeg'
import image16 from '../assets/gallery/GalleryImage16.jpeg'
import image17 from '../assets/gallery/GalleryImage17.jpeg'
import image18 from '../assets/gallery/GalleryImage18.jpeg'
import image19 from '../assets/gallery/GalleryImage19.jpeg'
import image20 from '../assets/gallery/GalleryImage20.jpeg'
import image21 from '../assets/gallery/GalleryImage21.jpeg'
import image22 from '../assets/gallery/GalleryImage22.jpeg'
import image23 from '../assets/gallery/GalleryImage23.jpeg'
import image24 from '../assets/gallery/GalleryImage24.jpeg'
import image25 from '../assets/gallery/GalleryImage25.jpeg'
import image26 from '../assets/gallery/GalleryImage26.jpeg'
import image27 from '../assets/gallery/GalleryImage27.jpeg'
import image28 from '../assets/gallery/GalleryImage28.jpeg'
import image29 from '../assets/gallery/GalleryImage29.jpeg'
import image30 from '../assets/gallery/GalleryImage30.jpeg'
import image31 from '../assets/gallery/GalleryImage31.jpeg'
import image32 from '../assets/gallery/GalleryImage32.jpeg'
import image33 from '../assets/gallery/GalleryImage33.jpeg'
import image34 from '../assets/gallery/GalleryImage34.jpeg'
import image35 from '../assets/gallery/GalleryImage35.jpeg'
import image36 from '../assets/gallery/GalleryImage36.jpeg'
import image37 from '../assets/gallery/GalleryImage37.jpeg'
import image38 from '../assets/gallery/GalleryImage38.jpeg'
import image39 from '../assets/gallery/GalleryImage39.jpeg'
import image40 from '../assets/gallery/GalleryImage40.jpeg'




const GalleryPage = () => {
    useEffect(() => {
        document.title = "Our Gallery | SCSM - Sampuran Computer Saksharta Mission";
    }, []);

    const [selectedImage, setSelectedImage] = useState(null);
    const [activeFilter, setActiveFilter] = useState('All');

    const filters = [
        { name: 'All', icon: LayoutGrid },
        { name: 'Infrastructure', icon: Monitor },
        { name: 'Training', icon: Award },
        { name: 'Learning', icon: Users },
        { name: 'Events', icon: Award }
    ];

    const allGalleryImages = [
        { url: image1, title: "Modern Computer Lab", category: "Infrastructure", size: "large" },
        { url: image2, title: "Coding Workshop", category: "Training", size: "medium" },
        { url: image3, title: "Student Collaboration", category: "Learning", size: "medium" },
        { url: image4, title: "Expert Mentorship", category: "Training", size: "large" },
        { url: image5, title: "Team Discussion", category: "Learning", size: "medium" },
        { url: image6, title: "Project Presentation", category: "Events", size: "large" },
        { url: image7, title: "Advanced Lab Setup", category: "Infrastructure", size: "medium" },
        { url: image8, title: "Individual Learning", category: "Training", size: "medium" },
        { url: image9, title: "Certification Ceremony", category: "Events", size: "large" },
        { url: image10, title: "Practical Lab Session", category: "Training", size: "medium" },
        { url: image11, title: "Computer Basics Class", category: "Learning", size: "medium" },
        { url: image12, title: "Campus Environment", category: "Infrastructure", size: "large" },
        { url: image13, title: "Annual Day Celebration", category: "Events", size: "medium" },
        { url: image14, title: "Advanced Software Training", category: "Training", size: "large" },
        { url: image15, title: "Interactive Learning", category: "Learning", size: "medium" },
        { url: image16, title: "New Lab Wing", category: "Infrastructure", size: "medium" },
        { url: image17, title: "Guest Lecture Series", category: "Training", size: "large" },
        { url: image18, title: "Student Seminar", category: "Learning", size: "medium" },
        { url: image19, title: "Cultural Event", category: "Events", size: "large" },
        { url: image20, title: "Tech Exhibition", category: "Events", size: "medium" },
        { url: image21, title: "Skill Development", category: "Training", size: "medium" },
        { url: image22, title: "Group Study", category: "Learning", size: "large" },
        { url: image23, title: "Network Lab", category: "Infrastructure", size: "medium" },
        { url: image24, title: "Student Achievement", category: "Events", size: "large" },
        { url: image25, title: "Digital Literacy Program", category: "Training", size: "medium" },
        { url: image26, title: "Innovative Projects", category: "Learning", size: "medium" },
        { url: image27, title: "Modern Classroom", category: "Infrastructure", size: "large" },
        { url: image28, title: "Workshop Session", category: "Training", size: "medium" },
        { url: image29, title: "Community Learning", category: "Learning", size: "medium" },
        { url: image30, title: "Prize Distribution", category: "Events", size: "large" },
        { url: image31, title: "IT Infrastructure", category: "Infrastructure", size: "medium" },
        { url: image32, title: "Coding Competition", category: "Events", size: "medium" },
        { url: image33, title: "Web Development Class", category: "Training", size: "large" },
        { url: image34, title: "Peer Tutoring", category: "Learning", size: "medium" },
        { url: image35, title: "High-end Workstations", category: "Infrastructure", size: "large" },
        { url: image36, title: "Career Guidance", category: "Training", size: "medium" },
        { url: image37, title: "Alumni Meet", category: "Events", size: "medium" },
        { url: image38, title: "Resource Center", category: "Infrastructure", size: "large" },
        { url: image39, title: "Hands-on Training", category: "Training", size: "medium" },
        { url: image40, title: "Valedictory Function", category: "Events", size: "large" }
    ];

    const filteredImages = useMemo(() => {
        if (activeFilter === 'All') return allGalleryImages;
        return allGalleryImages.filter(img => img.category === activeFilter);
    }, [activeFilter]);

    return (
        <div className="min-h-screen bg-white font-['Outfit']">
            <Navbar />

            {/* Premium Hero Section */}
            <div className="relative pt-32 pb-20 bg-[#0a0a0a] overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px]"></div>
                    <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-red-600/10 rounded-full blur-[120px]"></div>
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/5 backdrop-blur-md rounded-full border border-white/10 text-red-500 font-bold text-xs uppercase tracking-widest mb-6">
                            <ImageIcon size={14} />
                            <span>Visual Journey</span>
                        </div>
                        <h1 className="text-4xl md:text-7xl font-black text-white mb-6 leading-tight">
                            Captured <span className="text-transparent bg-clip-text bg-linear-to-r from-red-500 to-orange-500">Moments</span>
                        </h1>
                        <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
                            A reflection of our commitment to quality education, modern infrastructure, and student success at Sampuran Computer Saksharta Mission.
                        </p>
                    </div>
                </div>
            </div>

            {/* Filter Navigation */}
            <div className="sticky top-20 z-40 bg-white shadow-sm border-b border-gray-100 py-4">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between gap-4 overflow-x-auto pb-2 scrollbar-hide">
                        <div className="flex items-center space-x-2 text-gray-400">
                            <Filter size={18} />
                            <span className="text-sm font-bold uppercase tracking-widest whitespace-nowrap">Filter By:</span>
                        </div>
                        <div className="flex space-x-2">
                            {filters.map((filter) => (
                                <button
                                    key={filter.name}
                                    onClick={() => setActiveFilter(filter.name)}
                                    className={`flex items-center space-x-2 px-6 py-2.5 rounded-full text-sm font-black transition-all duration-300 whitespace-nowrap ${activeFilter === filter.name
                                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 translate-y-[-2px]'
                                        : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                                        }`}
                                >
                                    <filter.icon size={16} />
                                    <span>{filter.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Gallery Grid Section */}
            <div className="container mx-auto px-4 py-16">
                <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                    {filteredImages.map((image, index) => (
                        <div
                            key={`${activeFilter}-${index}`}
                            className="relative group transition-all duration-500 animate-in fade-in zoom-in-95"
                        >
                            <div
                                className="relative overflow-hidden rounded-2xl cursor-pointer bg-gray-100"
                                onClick={() => setSelectedImage(image)}
                            >
                                <img
                                    src={image.url}
                                    alt={image.title}
                                    className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                                    loading="lazy"
                                />

                                {/* Aesthetic Overlay */}
                                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <span className="inline-block px-3 py-1 bg-red-600 text-white text-[10px] font-black rounded-sm mb-3 uppercase tracking-tighter">
                                            {image.category}
                                        </span>
                                        <h3 className="text-white font-black text-2xl leading-tight">
                                            {image.title}
                                        </h3>
                                        <div className="mt-4 flex items-center space-x-2 text-white/70 text-sm font-bold uppercase tracking-widest">
                                            <ZoomIn size={16} className="text-red-500" />
                                            <span>Full Screen</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredImages.length === 0 && (
                    <div className="text-center py-20 bg-gray-50 rounded-4xl border-2 border-dashed border-gray-200">
                        <ImageIcon size={64} className="mx-auto text-gray-300 mb-6" />
                        <h3 className="text-2xl font-black text-gray-400 uppercase">No Images Found</h3>
                        <p className="text-gray-400 mt-2">Try selecting a different category.</p>
                        <button
                            onClick={() => setActiveFilter('All')}
                            className="mt-6 px-8 py-3 bg-blue-600 text-white font-black rounded-full"
                        >
                            Reset Filters
                        </button>
                    </div>
                )}
            </div>

            {/* Premium Lightbox Modal */}
            {selectedImage && (
                <div
                    className="fixed inset-0 bg-black/98 z-100 flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-300 backdrop-blur-md"
                    onClick={() => setSelectedImage(null)}
                >
                    <button
                        className="absolute top-8 right-8 w-12 h-12 bg-white/5 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-all duration-300 z-110 border border-white/10"
                        onClick={() => setSelectedImage(null)}
                    >
                        <X size={24} />
                    </button>

                    <div className="max-w-6xl w-full relative" onClick={(e) => e.stopPropagation()}>
                        <div className="rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] bg-[#111]">
                            <img
                                src={selectedImage.url}
                                alt={selectedImage.title}
                                className="w-full h-auto max-h-[80vh] object-contain animate-in zoom-in-95 duration-500"
                            />
                            <div className="p-8 bg-black/60 border-t border-white/5">
                                <span className="inline-block px-4 py-1.5 bg-red-600 text-white text-xs font-black rounded-sm mb-3 uppercase tracking-widest">
                                    {selectedImage.category}
                                </span>
                                <h3 className="text-white text-3xl font-black mb-2 leading-tight">
                                    {selectedImage.title}
                                </h3>
                                <p className="text-gray-400 font-bold uppercase tracking-tighter text-sm">Sampuran Computer Saksharta Mission Repository</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
};

export default GalleryPage;
