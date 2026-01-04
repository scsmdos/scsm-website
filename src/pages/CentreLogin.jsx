import React, { useState } from 'react';
import { ShieldCheck, User, Key, ArrowRight, ChevronRight, AlertCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const CentreLogin = () => {
    const [loginData, setLoginData] = useState({
        centreCode: '',
        password: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        // Simulating login - this would normally be an API call
        setTimeout(() => {
            setError('Invalid Centre Code or Password. Please contact administrator.');
            setIsLoading(false);
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-gray-50 font-['Outfit']">
            <Navbar />

            <div className="relative py-28 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop")' }}
                ></div>
                <div className="absolute inset-0 bg-blue-900/90"></div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-4 uppercase tracking-tight">
                        Centre <span className="text-red-500">Login</span>
                    </h1>
                    <p className="text-blue-200 flex items-center justify-center space-x-2 font-medium">
                        <span>LMS</span>
                        <ChevronRight size={16} />
                        <span className="text-white">Authorised Centre Portal</span>
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-16 mb-20 relative z-20">
                <div className="max-w-md mx-auto">
                    <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-blue-50">
                        {/* Login Header */}
                        <div className="bg-[#0f172a] p-10 text-center border-b-4 border-red-600">
                            <ShieldCheck size={40} />
                            <h2 className="text-2xl font-black text-white uppercase tracking-tight">Access Dashboard</h2>
                            <p className="text-blue-200/50 text-xs font-bold uppercase mt-1">For Registered Centres Only</p>
                        </div>

                        {/* Login Form */}
                        <div className="p-10">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-blue-900 uppercase ml-2">Centre Code</label>
                                    <div className="relative group">
                                        <User className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-600 transition-colors" size={20} />
                                        <input
                                            required
                                            type="text"
                                            value={loginData.centreCode}
                                            onChange={(e) => setLoginData({ ...loginData, centreCode: e.target.value })}
                                            placeholder="ENTER CODE"
                                            className="w-full pl-14 pr-6 py-5 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-red-600 focus:bg-white transition-all font-bold text-gray-700 uppercase"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black text-blue-900 uppercase ml-2">Password</label>
                                    <div className="relative group">
                                        <Key className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-600 transition-colors" size={20} />
                                        <input
                                            required
                                            type="password"
                                            value={loginData.password}
                                            onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                                            placeholder="••••••••"
                                            className="w-full pl-14 pr-6 py-5 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-red-600 focus:bg-white transition-all font-bold text-gray-700"
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center justify-between px-2">
                                    <label className="flex items-center space-x-2 cursor-pointer">
                                        <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-red-600 focus:ring-red-500" />
                                        <span className="text-xs font-bold text-gray-500 uppercase">Remember Me</span>
                                    </label>
                                    <a href="#" className="text-xs font-bold text-red-600 hover:underline uppercase">Forgot?</a>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className={`w-full py-5 rounded-2xl text-white font-black text-lg uppercase tracking-widest shadow-2xl transition-all flex items-center justify-center space-x-3 ${isLoading
                                        ? 'bg-gray-400 cursor-not-allowed'
                                        : 'bg-gradient-to-r from-blue-900 to-red-600 hover:-translate-y-1 hover:shadow-red-500/30'
                                        }`}
                                >
                                    <span>{isLoading ? 'VERIFYING...' : 'LOGIN NOW'}</span>
                                    {!isLoading && <ArrowRight size={20} />}
                                </button>
                            </form>

                            {error && (
                                <div className="mt-8 p-6 bg-red-50 border border-red-100 rounded-3xl flex items-center space-x-4 animate-shake">
                                    <AlertCircle className="text-red-500 shrink-0" size={24} />
                                    <p className="text-red-700 font-bold text-sm tracking-tight">{error}</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="mt-10 text-center">
                        <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">
                            New Centre? <Link to="/centre-enquiry" className="text-red-600 hover:underline ml-1">Apply for Franchise</Link>
                        </p>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default CentreLogin;
