import React, { useState, useEffect } from 'react';
import {
    Search, ShieldCheck, User, BookOpen, Calendar,
    ChevronRight, Award, FileText, CheckCircle2, XCircle
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const OnlineVerification = () => {
    useEffect(() => {
        document.title = "ID Verification | SCSM - Sampuran Computer Saksharta Mission";
    }, []);

    const [regNo, setRegNo] = useState('');
    const [searchResult, setSearchResult] = useState(null);
    const [isSearching, setIsSearching] = useState(false);
    const [error, setError] = useState('');
    const [activeVerification, setActiveVerification] = useState(null);

    const handleVerify = (e) => {
        e.preventDefault();
        setIsSearching(true);
        setError('');
        setSearchResult(null);

        // Simulate searching in localStorage
        setTimeout(() => {
            const students = JSON.parse(localStorage.getItem('scsm_students') || '[]');
            const found = students.find(s => s.registrationNumber.toUpperCase() === regNo.toUpperCase());

            if (found) {
                setSearchResult(found);
            } else {
                setError(`No records found for ${activeVerification?.title} with this ID.`);
            }
            setIsSearching(false);
        }, 1000);
    };

    const verificationCards = [
        { id: 'admission', title: "Admission Verification", icon: <User />, color: "bg-red-50 text-red-600", activeColor: "border-red-600 shadow-red-100" },
        { id: 'certificate', title: "Certificate Verification", icon: <Award />, color: "bg-blue-50 text-blue-600", activeColor: "border-blue-600 shadow-blue-100" },
        { id: 'marksheet', title: "Marksheet Verification", icon: <FileText />, color: "bg-indigo-50 text-indigo-600", activeColor: "border-indigo-600 shadow-indigo-100" },
        { id: 'typing', title: "Typing Certificate", icon: <BookOpen />, color: "bg-green-50 text-green-600", activeColor: "border-green-600 shadow-green-100" }
    ];

    return (
        <div className="min-h-screen bg-gray-50 font-['Outfit']">
            <style dangerouslySetInnerHTML={{
                __html: `
                @media print {
                    .no-print { display: none !important; }
                    .verify-card { 
                        box-shadow: none !important; 
                        border: 2px solid #eee !important;
                        margin: 0 !important;
                        padding: 30px !important;
                        width: 100% !important;
                    }
                    body { background: white !important; }
                }
            `}} />
            <div className="no-print sticky top-0 z-50"><Navbar /></div>

            {/* Banner Section with Image and Dark Blue Overlay */}
            <div className="relative py-28 overflow-hidden no-print">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop")' }}
                ></div>
                <div className="absolute inset-0 bg-[#0f172a]/90"></div> {/* Dark Blue Overlay */}

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-4 uppercase tracking-tight">
                        Online <span className="text-red-500">Verification</span>
                    </h1>
                    <p className="text-blue-200 flex items-center justify-center space-x-2 font-medium">
                        <span>Home</span>
                        <ChevronRight size={16} />
                        <span className="text-white">Online Verification</span>
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 -mt-12 mb-20 relative z-20">
                <div className="max-w-6xl mx-auto">

                    {/* Header Title with Dark Background */}
                    <div className="text-center mb-16 space-y-2 bg-[#0f172a] py-10 rounded-[40px] shadow-xl border-b-4 border-red-600 no-print">
                        <h2 className="text-2xl md:text-4xl font-black text-white px-4">
                            Verify Admission And <span className="text-red-500">Certificate</span>
                        </h2>
                        <p className="text-blue-200/70 font-medium italic">Please select a category below to proceed with verification</p>
                    </div>

                    {/* Verification Type Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 no-print">
                        {verificationCards.map((card) => (
                            <div
                                key={card.id}
                                onClick={() => {
                                    setActiveVerification(card);
                                    setSearchResult(null);
                                    setError('');
                                }}
                                className={`bg-white p-8 rounded-[32px] shadow-lg hover:shadow-2xl transition-all duration-300 border-2 cursor-pointer text-center flex flex-col items-center group
                                    ${activeVerification?.id === card.id ? card.activeColor : 'border-transparent hover:border-gray-200'}`}
                            >
                                <div className={`w-16 h-16 ${card.color} rounded-[20px] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${activeVerification?.id === card.id ? 'scale-110 shadow-lg' : ''}`}>
                                    {React.cloneElement(card.icon, { size: 32 })}
                                </div>
                                <h3 className={`font-black text-lg transition-colors uppercase tracking-tight 
                                    ${activeVerification?.id === card.id ? 'text-red-600' : 'text-gray-800'}`}>
                                    {card.title}
                                </h3>
                                {activeVerification?.id === card.id && (
                                    <div className="mt-4 px-3 py-1 bg-red-600 text-white text-[10px] font-black rounded-full uppercase tracking-widest animate-bounce">Selected</div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Conditional Search Section */}
                    {activeVerification ? (
                        <div className="max-w-2xl mx-auto bg-white rounded-[40px] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] p-8 md:p-10 border border-blue-50 animate-fadeIn">
                            <div className="text-center mb-8">
                                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-900 text-white rounded-xl mb-3 shadow-lg shadow-blue-900/20">
                                    <ShieldCheck size={24} />
                                </div>
                                <h3 className="text-xl font-black text-gray-900 uppercase">{activeVerification.title}</h3>
                                <p className="text-xs text-gray-400 mt-1">Enter the registration or certificate number to verify</p>
                            </div>

                            <form onSubmit={handleVerify} className="space-y-4 no-print">
                                <div className="relative group">
                                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-600 transition-colors" size={18} />
                                    <input
                                        required
                                        type="text"
                                        value={regNo}
                                        onChange={(e) => setRegNo(e.target.value)}
                                        placeholder={`ENTER ${activeVerification.title.split(' ')[0].toUpperCase()} NO.`}
                                        className="w-full pl-12 pr-6 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-red-600 focus:bg-white transition-all font-bold text-gray-700 tracking-wider text-sm"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={isSearching}
                                    className={`w-full py-4 rounded-2xl text-white font-black text-base uppercase tracking-widest shadow-xl transition-all ${isSearching
                                        ? 'bg-gray-400 cursor-not-allowed'
                                        : 'bg-linear-to-r from-blue-900 to-red-600 hover:-translate-y-0.5 hover:shadow-red-500/20'
                                        }`}
                                >
                                    {isSearching ? 'Checking...' : 'Verify Result Now'}
                                </button>
                            </form>

                            {/* Error Message */}
                            {error && (
                                <div className="mt-8 p-6 bg-red-50 border border-red-100 rounded-3xl flex items-center space-x-4 animate-shake no-print">
                                    <XCircle className="text-red-500 shrink-0" size={24} />
                                    <p className="text-red-700 font-bold">{error}</p>
                                </div>
                            )}

                            {/* Search Result */}
                            {searchResult && (
                                <div className="mt-12 p-8 bg-blue-50 border border-blue-100 rounded-[32px] animate-fadeIn verify-card">
                                    <div className="flex items-center justify-between mb-8 pb-4 border-b border-blue-200">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-12 h-12 bg-blue-900 text-white rounded-xl flex items-center justify-center no-print">
                                                <ShieldCheck size={24} />
                                            </div>
                                            <div>
                                                <h4 className="font-black text-blue-900 uppercase">Verification Success</h4>
                                                <p className="text-xs font-bold text-blue-600">Official Student Record Found</p>
                                            </div>
                                        </div>
                                        <span className="bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-tighter">Verified</span>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-4">
                                            <DetailRow label="Student Name" value={searchResult.fullName} />
                                            <DetailRow label="Father's Name" value={searchResult.fatherName} />
                                            <DetailRow label="Registration No" value={searchResult.registrationNumber} />
                                        </div>
                                        <div className="space-y-4">
                                            <DetailRow label="Course Name" value={searchResult.course} />
                                            <DetailRow label="Enrollment Date" value={searchResult.enrollmentDate} />
                                            <DetailRow label="Current Status" value="Active / Enrolled" />
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => window.print()}
                                        className="mt-10 w-full py-4 border-2 border-blue-900 text-blue-900 font-black rounded-2xl hover:bg-blue-900 hover:text-white transition-all uppercase tracking-tighter no-print"
                                    >
                                        Print Verification Report (PDF)
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-white rounded-[40px] border-2 border-dashed border-gray-200 no-print">
                            <ShieldCheck size={64} className="mx-auto text-gray-200 mb-4" />
                            <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">Please select a card above to begin verification</p>
                        </div>
                    )}
                </div>
            </div>

            <div className="no-print"><Footer /></div>
        </div>
    );
};

const DetailRow = ({ label, value }) => (
    <div className="space-y-1">
        <p className="text-[10px] font-black text-blue-600/50 uppercase">{label}</p>
        <p className="font-bold text-gray-800 border-b border-blue-100 pb-1">{value || 'N/A'}</p>
    </div>
);

export default OnlineVerification;
