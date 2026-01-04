import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

const BackToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    // Show button when page is scrolled up to given distance
    const toggleVisibility = () => {
        if (window.pageYOffset > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    // Set the top cordinate to 0
    // make scrolling smooth
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    useEffect(() => {
        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    return (
        <div className="fixed bottom-6 right-6 z-40 scale-90 md:scale-100">
            {isVisible && (
                <button
                    onClick={scrollToTop}
                    className="w-10 h-10 rounded-full bg-[#0f172a] text-white shadow-2xl hover:bg-red-600 transition-all duration-300 transform hover:scale-110 active:scale-95 border-2 border-white/20 flex items-center justify-center group"
                    aria-label="Back to top"
                >
                    <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform duration-300" />
                </button>
            )}
        </div>
    );
};

export default BackToTop;
