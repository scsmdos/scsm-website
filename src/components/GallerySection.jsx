import React, { useState } from 'react';
import { Image as ImageIcon, ArrowRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import image1 from '../assets/gallery/GalleryImage1.jpeg'
import image2 from '../assets/gallery/GelleryImage2.webp'
import image3 from '../assets/gallery/GalleryImage3.jpeg'
// import image4 from '../assets/gallery/GalleryImage4.jpeg'
// import image5 from '../assets/gallery/GalleryImage5.jpeg'
// import image6 from '../assets/gallery/GalleryImage6.jpeg'
import image7 from '../assets/gallery/GalleryImage7.jpeg'
// import image8 from '../assets/gallery/GalleryImage8.jpeg'
// import image9 from '../assets/gallery/GalleryImage9.jpeg'


const GallerySection = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    const galleryImages = [
        {
            url: image1,
            title: "Modern Computer Lab",
            category: "Infrastructure"
        },
        {
            url: image2,
            title: "Coding Workshop",
            category: "Training"
        },
        {
            url: image3,
            title: "Student Collaboration",
            category: "Learning"
        },
        {
            url: image7,
            title: "Expert Mentorship",
            category: "Faculty"
        }
    ];

    return (
        <div className="w-full py-24 bg-white font-['Outfit']">
            <div className="container mx-auto px-4">

                {/* Header */}
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center space-x-2 text-green-600 font-bold uppercase tracking-widest mb-3">
                        <ImageIcon size={20} />
                        <span>Gallery</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-blue-900">
                        Our <span className="text-red-600">Gallery</span>
                    </h2>
                    <div className="w-24 h-1.5 bg-red-600 mx-auto mt-5 rounded-full"></div>
                    <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
                        Take a glimpse into our state-of-the-art facilities and vibrant learning environment.
                    </p>
                </div>

                {/* Gallery Grid - 4 Images */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {galleryImages.map((image, index) => (
                        <div
                            key={index}
                            onClick={() => setSelectedImage(image)}
                            className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 aspect-[4/3] cursor-pointer"
                        >
                            {/* Image */}
                            <img
                                src={image.url}
                                alt={image.title}
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <span className="inline-block px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full mb-2">
                                        {image.category}
                                    </span>
                                    <h3 className="text-white font-bold text-lg">
                                        {image.title}
                                    </h3>
                                </div>
                            </div>

                            {/* Corner Accent */}
                            <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </div>
                    ))}
                </div>

                {/* View More Button */}
                <div className="text-center">
                    <Link to="/gallery">
                        <button className="group inline-flex items-center space-x-3 bg-gradient-to-r from-blue-900 to-blue-800 hover:from-red-600 hover:to-red-700 text-white font-bold px-8 py-2.5 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                            <span className="text-base">View More</span>
                            <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-300" />
                        </button>
                    </Link>
                </div>

            </div>

            {/* Image Modal (Light Box) */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-in fade-in duration-300"
                    onClick={() => setSelectedImage(null)}
                >
                    <button
                        className="absolute top-8 right-8 text-white hover:text-red-500 transition-colors cursor-pointer"
                        onClick={() => setSelectedImage(null)}
                    >
                        <X size={40} />
                    </button>
                    <div
                        className="relative max-w-5xl max-h-[90vh] w-full flex items-center justify-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={selectedImage.url}
                            alt={selectedImage.title}
                            className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl animate-in zoom-in-95 duration-300"
                        />
                        <div className="absolute bottom-[-40px] left-0 right-0 text-center text-white">
                            <h3 className="text-xl font-bold">{selectedImage.title}</h3>
                            <p className="text-sm text-gray-400">{selectedImage.category}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GallerySection;
