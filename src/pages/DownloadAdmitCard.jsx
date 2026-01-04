import React, { useState } from 'react';
import {
    Download, User, ShieldCheck, ChevronRight,
    FileText, XCircle, Printer, BookOpen, Fingerprint
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const DownloadAdmitCard = () => {
    const [formData, setFormData] = useState({
        enrollmentNo: '',
        studentName: ''
    });
    const [searchResult, setSearchResult] = useState(null);
    const [isSearching, setIsSearching] = useState(false);
    const [error, setError] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        setIsSearching(true);
        setError('');
        setSearchResult(null);

        // Simulate searching in localStorage
        setTimeout(() => {
            const students = JSON.parse(localStorage.getItem('scsm_students') || '[]');
            const found = students.find(s =>
                s.registrationNumber.toUpperCase() === formData.enrollmentNo.toUpperCase() &&
                s.fullName.toLowerCase().includes(formData.studentName.toLowerCase())
            );

            if (found) {
                setSearchResult(found);
            } else {
                setError('No Admit Card found for these details. Please check your Registration No. and Name.');
            }
            setIsSearching(false);
        }, 1200);
    };

    return (
        <div className="min-h-screen bg-gray-50 font-['Outfit']">
            <style dangerouslySetInnerHTML={{
                __html: `
                @media print {
                    .no-print { display: none !important; }
                    .admit-card-container { 
                        box-shadow: none !important; 
                        border: 2px solid #eee !important;
                        margin: 0 !important;
                        padding: 0 !important;
                    }
                    body { background: white !important; }
                }
            `}} />
            <div className="no-print sticky top-0 z-50"><Navbar /></div>

            {/* Banner Section */}
            <div className="relative py-28 overflow-hidden no-print">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1434031211128-a391111cba4e?q=80&w=2070&auto=format&fit=crop")' }}
                ></div>
                <div className="absolute inset-0 bg-[#0f172a]/90"></div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-4 uppercase tracking-tight">
                        Admit <span className="text-red-500">Card</span>
                    </h1>
                    <p className="text-blue-200 flex items-center justify-center space-x-2 font-medium">
                        <span>Download</span>
                        <ChevronRight size={16} />
                        <span className="text-white">Download Admit Card</span>
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 -mt-12 mb-20 relative z-20">
                <div className="max-w-6xl mx-auto">

                    {/* Header Title with Dark Background */}
                    <div className="text-center mb-16 space-y-2 bg-[#0f172a] py-10 rounded-[40px] shadow-xl border-b-4 border-red-600 no-print">
                        <h2 className="text-2xl md:text-4xl font-black text-white px-4 uppercase">
                            Examination <span className="text-red-500">Admit Card</span> Portal
                        </h2>
                        <p className="text-blue-200/70 font-medium italic">Enter your enrollment details to download admit card</p>
                    </div>

                    <div className="max-w-2xl mx-auto">
                        {/* Search Form */}
                        {!searchResult && (
                            <div className="bg-white rounded-[40px] shadow-2xl p-8 md:p-12 border border-blue-50 animate-fadeIn no-print">
                                <div className="text-center mb-10">
                                    <div className="inline-flex items-center justify-center w-16 h-16 bg-red-600 text-white rounded-2xl mb-4 shadow-xl shadow-red-600/20">
                                        <Fingerprint size={32} />
                                    </div>
                                    <h3 className="text-2xl font-black text-gray-900 uppercase">Input Your Details</h3>
                                </div>

                                <form onSubmit={handleSearch} className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-blue-900 uppercase ml-2">Enrollment / Reg No.</label>
                                        <div className="relative group">
                                            <FileText className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-600 transition-colors" size={20} />
                                            <input
                                                required
                                                type="text"
                                                value={formData.enrollmentNo}
                                                onChange={(e) => setFormData({ ...formData, enrollmentNo: e.target.value })}
                                                placeholder="SCSM/2024/XXXX"
                                                className="w-full pl-14 pr-6 py-5 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-red-600 focus:bg-white transition-all font-bold text-gray-700 uppercase tracking-widest text-sm"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-blue-900 uppercase ml-2">Student Full Name</label>
                                        <div className="relative group">
                                            <User className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-600 transition-colors" size={20} />
                                            <input
                                                required
                                                type="text"
                                                value={formData.studentName}
                                                onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                                                placeholder="AS PER ADMISSION FORM"
                                                className="w-full pl-14 pr-6 py-5 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-red-600 focus:bg-white transition-all font-bold text-gray-700 uppercase tracking-widest text-sm"
                                            />
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSearching}
                                        className={`w-full py-5 rounded-2xl text-white font-black text-lg uppercase tracking-widest shadow-2xl transition-all ${isSearching
                                            ? 'bg-gray-400 cursor-not-allowed'
                                            : 'bg-gradient-to-r from-blue-900 to-red-600 hover:-translate-y-1 hover:shadow-red-500/30'
                                            }`}
                                    >
                                        {isSearching ? 'FINDING ADMIT CARD...' : 'SEARCH ADMIT CARD'}
                                    </button>
                                </form>

                                {error && (
                                    <div className="mt-8 p-6 bg-red-50 border border-red-100 rounded-3xl flex items-center space-x-4 animate-shake text-sm">
                                        <XCircle className="text-red-500 shrink-0" size={24} />
                                        <p className="text-red-700 font-bold">{error}</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Admit Card Found View */}
                        {searchResult && (
                            <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-blue-100 animate-fadeIn admit-card-container">
                                {/* Admit Card Header */}
                                <div className="bg-gradient-to-r from-blue-900 to-blue-800 p-8 text-center border-b-4 border-red-600">
                                    <h4 className="text-white font-black text-xl uppercase tracking-widest">SCSM Examination Admit Card</h4>
                                    <p className="text-blue-200 text-xs font-bold mt-1">SESSION 2023-2024</p>
                                </div>

                                <div className="p-8 md:p-12">
                                    <div className="flex flex-col md:flex-row gap-8 mb-10">
                                        {/* Student Photo Mock */}
                                        <div className="w-32 h-40 bg-gray-100 border-2 border-gray-200 rounded-xl flex flex-col items-center justify-center text-gray-400 shrink-0">
                                            <User size={48} />
                                            <p className="text-[10px] font-bold mt-2 uppercase">PHOTO</p>
                                        </div>

                                        {/* Student Details Table */}
                                        <div className="flex-1 space-y-4">
                                            <DetailRow label="Student Name" value={searchResult.fullName} />
                                            <DetailRow label="Enrollment No" value={searchResult.registrationNumber} />
                                            <DetailRow label="Father's Name" value={searchResult.fatherName} />
                                            <div className="grid grid-cols-2 gap-4">
                                                <DetailRow label="Course" value={searchResult.course} />
                                                <DetailRow label="Roll No" value={`ROLL-${searchResult.registrationNumber.split('/').pop()}`} />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Exam Schedule Mock */}
                                    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 mb-10">
                                        <h5 className="text-blue-900 font-black text-xs uppercase mb-4 flex items-center">
                                            <BookOpen size={14} className="mr-2" />
                                            Examination Schedule
                                        </h5>
                                        <div className="space-y-2">
                                            <ScheduleRow date="As per schedule" subject="Final Examination (Theory)" />
                                            <ScheduleRow date="As per schedule" subject="Final Examination (Practical)" />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 no-print">
                                        <button
                                            onClick={() => window.print()}
                                            className="py-4 border-2 border-blue-900 text-blue-900 font-black rounded-2xl hover:bg-blue-900 hover:text-white transition-all uppercase tracking-tighter flex items-center justify-center"
                                        >
                                            <Printer size={18} className="mr-2" />
                                            Print Admit Card
                                        </button>
                                        <button
                                            onClick={() => window.print()}
                                            className="py-4 bg-red-600 text-white font-black rounded-2xl hover:bg-red-700 transition-all uppercase tracking-tighter flex items-center justify-center shadow-lg shadow-red-500/20"
                                        >
                                            <Download size={18} className="mr-2" />
                                            Download PDF
                                        </button>
                                    </div>

                                    <button
                                        onClick={() => setSearchResult(null)}
                                        className="mt-6 w-full text-gray-400 text-xs font-bold uppercase hover:text-red-600 transition-colors no-print"
                                    >
                                        Search Another Enrollment
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="no-print"><Footer /></div>
        </div>
    );
};

const DetailRow = ({ label, value }) => (
    <div className="space-y-1">
        <p className="text-[10px] font-black text-blue-900/50 uppercase">{label}</p>
        <p className="font-bold text-gray-800 border-b border-gray-100 pb-1">{value || 'N/A'}</p>
    </div>
);

const ScheduleRow = ({ date, subject }) => (
    <div className="flex justify-between items-center text-sm py-1 border-b border-white/50">
        <span className="font-bold text-gray-700">{subject}</span>
        <span className="text-gray-500">{date}</span>
    </div>
);

export default DownloadAdmitCard;
