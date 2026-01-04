
import React, { useState, useEffect } from 'react';
import {
    Clock, BookOpen, AlertCircle, ChevronRight, GraduationCap,
    CheckCircle2, XCircle, Award
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { QUESTIONS_DB } from '../data/questions';

const OnlineExam = () => {
    // Views: 'LOGIN' | 'PAYMENT_SUCCESS' | 'INSTRUCTIONS' | 'EXAM' | 'RESULT'
    const [view, setView] = useState('LOGIN');
    const [loading, setLoading] = useState(false);

    // User Session Data
    const [userState, setUserState] = useState({
        name: '',
        mobile: '',
        centerName: '',
        selectedSubject: null,
        courseName: '',
        remainingAttempts: 0
    });

    // Login Form Data (Strict Auth)
    const [loginData, setLoginData] = useState({ name: '', mobile: '', email: '' });

    // Exam Session Data
    const [examData, setExamData] = useState({
        questions: [],
        currentQuestionIndex: 0,
        answers: {}, // { qId: { selectedOption: 'a', isCorrect: true/false } }
        timeLeft: 600, // 10 mins
        isTimerRunning: false,
        score: null
    });

    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

    // Initial Load - Check URL Params for Payment Verification
    useEffect(() => {
        const query = new URLSearchParams(window.location.search);
        const orderId = query.get('order_id');
        const status = query.get('status');

        if (status === 'success' && orderId) {
            verifyPayment(orderId);
        }
    }, []);

    const verifyPayment = async (orderId) => {
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE_URL}/api/verify-payment`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ orderId })
            });
            const data = await res.json();

            if (data.success) {
                setUserState({
                    name: data.user.name,
                    mobile: data.user.mobile,
                    centerName: data.user.centerName,
                    selectedSubject: data.user.selectedSubject,
                    courseName: data.user.courseName,
                    remainingAttempts: data.user.attemptsLeft
                });
                // Remove query params
                window.history.replaceState({}, document.title, window.location.pathname);
                setView('PAYMENT_SUCCESS');
            } else {
                alert("Payment verification failed: " + data.message);
                setView('LOGIN');
            }
        } catch (error) {
            console.error("Verification Error", error);
            alert("Verification Failed. Please contact support.");
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch(`${API_BASE_URL}/api/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(loginData)
            });

            const data = await res.json();

            if (res.ok && data.success) {
                setUserState({
                    name: data.user.name,
                    mobile: data.user.mobile,
                    centerName: data.user.centerName,
                    selectedSubject: data.user.selectedSubject,
                    courseName: data.user.courseName,
                    remainingAttempts: data.user.attemptsLeft
                });
                setView('INSTRUCTIONS');
            } else {
                alert(data.message || "Login Failed. Please Check Details.");
            }
        } catch (error) {
            console.error("Login Error", error);
            alert("Unable to connect to server.");
        } finally {
            setLoading(false);
        }
    };

    // Timer Logic
    useEffect(() => {
        let timer;
        if (examData.isTimerRunning && examData.timeLeft > 0) {
            timer = setInterval(() => {
                setExamData(prev => ({ ...prev, timeLeft: prev.timeLeft - 1 }));
            }, 1000);
        } else if (examData.timeLeft === 0 && examData.isTimerRunning) {
            handleEndExam();
        }
        return () => clearInterval(timer);
    }, [examData.isTimerRunning, examData.timeLeft]);


    // --- HANDLERS ---

    const handleStartExam = async () => {
        if (!userState.mobile) return;

        // Backend Attempt Decrement
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE_URL}/api/start-exam`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ mobile: userState.mobile })
            });

            const data = await res.json();

            if (data.success) {
                // Update Local State
                setUserState(prev => ({ ...prev, remainingAttempts: data.attemptsLeft }));

                // Load Questions Logic
                let rawQuestions = QUESTIONS_DB[userState.selectedSubject] || [];
                let subjectQuestions = [];
                if (Array.isArray(rawQuestions)) {
                    if (Array.isArray(rawQuestions[0])) { subjectQuestions = rawQuestions.flat(); } else { subjectQuestions = rawQuestions; }
                }
                subjectQuestions = subjectQuestions.map((q, idx) => ({ ...q, id: q.q_no || idx }));

                setExamData({
                    questions: subjectQuestions,
                    currentQuestionIndex: 0,
                    answers: {},
                    timeLeft: 600,
                    isTimerRunning: true,
                    score: null
                });
                setView('EXAM');
            } else {
                alert(data.message || "Could not start exam. Check attempts.");
            }
        } catch (error) {
            console.error(error);
            alert("Connection Failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleAnswerSelect = (qId, selectedOptionKey) => {
        // ONE TIME SELECTION POLICY
        if (examData.answers[qId]) return;

        const currentQuestion = examData.questions.find(q => q.id === qId);
        const correctOptionKey = currentQuestion.correct_option;
        const isCorrect = selectedOptionKey === correctOptionKey;

        setExamData(prev => ({
            ...prev,
            answers: {
                ...prev.answers,
                [qId]: {
                    selected: selectedOptionKey,
                    isCorrect: isCorrect
                }
            }
        }));
    };

    const handleNext = () => {
        if (examData.currentQuestionIndex < examData.questions.length - 1) {
            setExamData(prev => ({ ...prev, currentQuestionIndex: prev.currentQuestionIndex + 1 }));
        } else {
            handleEndExam();
        }
    };

    const handleEndExam = () => {
        let correctCount = 0;
        examData.questions.forEach(q => {
            const answerData = examData.answers[q.id];
            if (answerData && answerData.isCorrect) {
                correctCount++;
            }
        });

        const finalScore = {
            total: examData.questions.length,
            correct: correctCount,
            per: Math.round((correctCount / examData.questions.length) * 100)
        };

        setExamData(prev => ({
            ...prev,
            isTimerRunning: false,
            score: finalScore
        }));
        setView('RESULT');
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    return (
        <div className="min-h-screen bg-gray-50 font-['Outfit']">
            <style dangerouslySetInnerHTML={{
                __html: `
                @media print {
                    .no-print { display: none !important; }
                    .print-only { display: block !important; }
                    .result-card { box-shadow: none !important; border: 2px solid #eee !important; margin: 0 !important; width: 100% !important; }
                    body { background: white !important; }
                }
            `}} />

            <div className="no-print sticky top-0 z-50"><Navbar /></div>

            {/* Banner */}
            <div className="relative py-16 bg-blue-900 border-b-4 border-red-600 no-print">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
                </div>
                <div className="container mx-auto px-4 text-center text-white relative z-10">
                    <h1 className="text-3xl md:text-5xl font-black uppercase mb-3 drop-shadow-md">Online Exam Portal</h1>
                    <div className="flex items-center justify-center space-x-2 text-blue-200 bg-blue-800/50 inline-block px-4 py-1 rounded-full backdrop-blur-sm border border-blue-700">
                        <GraduationCap size={18} />
                        <span className="font-bold tracking-widest text-xs">YUVA KUSHAL PROGRAM (BIHAR GOVT)</span>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-10 mb-20 relative z-10 transition-all duration-300">
                <div className="max-w-4xl mx-auto">

                    {/* 1. PAYMENT SUCCESS VIEW */}
                    {view === 'PAYMENT_SUCCESS' && (
                        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 animate-fadeIn no-print border-t-8 border-green-500 text-center">
                            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 ring-4 ring-green-50">
                                <CheckCircle2 size={40} />
                            </div>
                            <h2 className="text-3xl font-black text-gray-900 uppercase mb-2">Congratulations, {userState.name.split(' ')[0]}!</h2>
                            <p className="text-gray-500 font-bold max-w-md mx-auto mb-8">
                                Your enrollment in <span className="text-blue-900">{userState.courseName}</span> is confirmed.
                                <br /><span className="text-sm font-normal">You can now access your practice exams. Best of luck!</span>
                            </p>

                            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 max-w-xs mx-auto mb-8 text-left shadow-sm">
                                <div className="space-y-2">
                                    <div className="flex justify-between text-xs">
                                        <span className="text-gray-500 font-bold uppercase">Course ID</span>
                                        <span className="font-bold text-gray-900">{userState.courseName}</span>
                                    </div>
                                    <div className="flex justify-between text-xs">
                                        <span className="text-gray-500 font-bold uppercase">Attempts</span>
                                        <span className="font-bold text-green-600">{userState.remainingAttempts} / 30</span>
                                    </div>
                                </div>
                            </div>

                            <button onClick={() => setView('INSTRUCTIONS')} className="w-full md:w-auto px-10 py-4 bg-[#0f172a] text-white font-black rounded-xl hover:bg-green-600 shadow-xl hover:shadow-2xl transition-all uppercase tracking-widest text-sm flex items-center justify-center mx-auto">
                                Start Exam Preparation <ChevronRight className="ml-2" />
                            </button>
                        </div>
                    )}

                    {/* 2. LOGIN VIEW */}
                    {view === 'LOGIN' && (
                        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10 animate-fadeIn no-print border-t-8 border-blue-900 text-center">
                            <div className="mb-8">
                                <h2 className="text-2xl font-black text-gray-900 uppercase">Student Login Portal</h2>
                                <p className="text-gray-500 text-sm mt-1">Access your practice exam session</p>
                            </div>

                            <form onSubmit={handleLogin} className="max-w-md mx-auto space-y-4 text-left">
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 uppercase mb-2">Registered Full Name</label>
                                    <div className="relative">
                                        <input required type="text" className="w-full p-4 bg-gray-50 border rounded-xl font-bold pl-12" placeholder="e.g. Rahul Kumar"
                                            autoComplete="name"
                                            value={loginData.name} onChange={e => setLoginData({ ...loginData, name: e.target.value })} />
                                        <span className="absolute left-4 top-4 text-gray-400">👤</span>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 uppercase mb-2">Mobile Number</label>
                                    <div className="relative">
                                        <input required type="tel" className="w-full p-4 bg-gray-50 border rounded-xl font-bold pl-12" placeholder="Registered 10-digit Mobile"
                                            autoComplete="tel"
                                            value={loginData.mobile} onChange={e => setLoginData({ ...loginData, mobile: e.target.value })} />
                                        <span className="absolute left-4 top-4 text-gray-400">📞</span>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 uppercase mb-2">Email Address</label>
                                    <div className="relative">
                                        <input required type="email" className="w-full p-4 bg-gray-50 border rounded-xl font-bold pl-12" placeholder="Registered Email ID"
                                            autoComplete="email"
                                            value={loginData.email} onChange={e => setLoginData({ ...loginData, email: e.target.value })} />
                                        <span className="absolute left-4 top-4 text-gray-400">✉️</span>
                                    </div>
                                </div>
                                <button type="submit" disabled={loading} className="w-full py-4 bg-[#0f172a] text-white font-black rounded-xl hover:bg-blue-800 uppercase tracking-widest mt-2 shadow-lg transition-transform active:scale-95 disabled:opacity-50 flex justify-center items-center">
                                    {loading ? <span className="animate-spin mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span> : null}
                                    {loading ? 'Verifying Identity...' : 'Login & Check Identity'}
                                </button>
                                <p className="text-[10px] text-center text-gray-400 font-medium pt-2">
                                    * Please use the exact Name and Email used during enrollment.
                                </p>
                            </form>

                            <div className="mt-8 pt-8 border-t border-gray-100">
                                <p className="text-xs font-bold text-gray-400 uppercase mb-4">Don't have an Access Pass?</p>
                                <a href="/it-training" className="inline-block px-6 py-3 bg-red-100 text-red-600 font-bold rounded-lg hover:bg-red-200 uppercase text-xs">
                                    Buy Information Technology Course
                                </a>
                            </div>
                        </div>
                    )}

                    {/* 3. INSTRUCTIONS VIEW */}
                    {view === 'INSTRUCTIONS' && (
                        <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 animate-fadeIn no-print border-t-8 border-gray-900">
                            <h3 className="text-xl font-black text-gray-900 uppercase mb-6 flex items-center">
                                <AlertCircle className="mr-2 text-red-600" />
                                Exam Instructions: {userState.selectedSubject}
                            </h3>
                            <div className="space-y-3 mb-8 text-gray-600 font-medium text-sm">
                                <p className="flex items-center"><CheckCircle2 size={16} className="text-green-500 mr-2" /> This exam consists of multiple-choice questions.</p>
                                <p className="flex items-center"><CheckCircle2 size={16} className="text-green-500 mr-2" /> Validity: 20 Days | Attempts Left: {userState.remainingAttempts}</p>
                                <p className="flex items-center"><CheckCircle2 size={16} className="text-green-500 mr-2" /> Do not refresh the page or you will lose an attempt (Automatic Decrement).</p>
                                <p className="flex items-center"><CheckCircle2 size={16} className="text-green-500 mr-2" /> Your result will be generated instantly after submission.</p>
                            </div>
                            <div className="flex gap-4">
                                <button onClick={() => setView('LOGIN')} className="flex-1 py-4 bg-gray-100 text-gray-700 font-black rounded-xl hover:bg-gray-200 transition-colors uppercase tracking-widest text-xs">
                                    Logout
                                </button>
                                <button onClick={handleStartExam} disabled={loading} className="flex-1 py-4 bg-[#0f172a] text-white font-black rounded-xl hover:bg-blue-800 transition-colors uppercase tracking-widest text-xs shadow-lg disabled:opacity-50">
                                    {loading ? 'Starting...' : 'Start Exam Now'}
                                </button>
                            </div>
                        </div>
                    )}

                    {/* 4. EXAM INTERFACE */}
                    {view === 'EXAM' && (
                        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-blue-50 animate-fadeIn no-print select-none">
                            <div className="bg-[#0f172a] p-6 flex justify-between items-center border-b-4 border-red-600">
                                <div className="text-white">
                                    <h4 className="font-black text-lg uppercase tracking-widest">SCSM Online Test ({userState.selectedSubject})</h4>
                                    <p className="text-blue-300 text-[10px] font-bold uppercase tracking-tight opacity-70">Student: {userState.name}</p>
                                </div>
                                <div className={`flex items-center space-x-2 px-4 py-2 rounded-xl border-2 ${examData.timeLeft < 60 ? 'bg-red-500/10 border-red-500 text-red-500 animate-pulse' : 'bg-white/10 border-white/20 text-white'}`}>
                                    <Clock size={18} />
                                    <span className="font-black text-lg tabular-nums">{formatTime(examData.timeLeft)}</span>
                                </div>
                            </div>
                            <div className="p-6 md:p-10">
                                <div className="mb-8">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="bg-blue-50 text-blue-900 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-blue-100">
                                            Question {examData.currentQuestionIndex + 1} / {examData.questions.length}
                                        </span>
                                    </div>
                                    <h3 className="text-xl md:text-2xl font-black text-gray-900 mt-2 hover:text-blue-900 transition-colors">
                                        {/* Display Question */}
                                        {examData.questions[examData.currentQuestionIndex]?.question || "Loading..."}
                                    </h3>
                                </div>

                                <div className="space-y-4 mb-10">
                                    {/* Options */}
                                    {examData.questions[examData.currentQuestionIndex]?.options &&
                                        Object.entries(examData.questions[examData.currentQuestionIndex].options).map(([key, value]) => {
                                            const qId = examData.questions[examData.currentQuestionIndex].id;
                                            const answerStatus = examData.answers[qId];
                                            let containerClass = "bg-white border-gray-200 hover:border-blue-400 hover:bg-blue-50/30";
                                            let iconClass = "bg-gray-100 text-gray-500 border border-gray-200";

                                            if (answerStatus) {
                                                if (answerStatus.selected === key) {
                                                    if (answerStatus.isCorrect) {
                                                        containerClass = "bg-green-50 border-green-500 ring-1 ring-green-500";
                                                        iconClass = "bg-green-500 text-white border-green-500";
                                                    } else {
                                                        containerClass = "bg-red-50 border-red-500 ring-1 ring-red-500";
                                                        iconClass = "bg-red-500 text-white border-red-500";
                                                    }
                                                } else {
                                                    containerClass = "bg-gray-50 border-gray-100 opacity-50";
                                                }
                                            }

                                            return (
                                                <div key={key} onClick={() => handleAnswerSelect(qId, key)} className={`flex items-center p-3 rounded-2xl border-2 transition-all cursor-pointer group ${containerClass}`}>
                                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mr-5 font-black text-sm uppercase transition-colors shrink-0 ${iconClass}`}>{key}</div>
                                                    <span className="text-sm md:text-base font-bold text-gray-700">{value}</span>
                                                    {answerStatus && answerStatus.selected === key && (
                                                        <div className="ml-auto">
                                                            {answerStatus.isCorrect ? <CheckCircle2 size={24} className="text-green-500" /> : <XCircle size={24} className="text-red-500" />}
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })}
                                </div>

                                <div className="flex justify-end pt-6 border-t border-gray-100">
                                    <button onClick={handleNext} className="px-8 py-3.5 bg-gray-900 text-white font-black rounded-xl shadow-lg hover:bg-gray-800 transition-all uppercase tracking-widest text-xs flex items-center">
                                        {examData.currentQuestionIndex < examData.questions.length - 1 ? 'Next Question' : 'Submit Exam'}
                                        <ChevronRight size={16} className="ml-2" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* 5. RESULT VIEW */}
                    {view === 'RESULT' && (
                        <div className="bg-white rounded-[40px] shadow-2xl p-8 md:p-12 text-center border-2 border-blue-100 animate-fadeIn relative overflow-hidden result-card">
                            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-900 via-red-600 to-blue-900 no-print"></div>
                            <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 no-print ring-4 ring-blue-100">
                                <Award size={52} />
                            </div>
                            <h2 className="text-3xl font-black text-gray-900 mb-1">Examination Results</h2>
                            <p className="text-gray-400 font-medium mb-10 uppercase tracking-widest text-[10px]">Official Score Card Generated</p>
                            <div className="max-w-md mx-auto grid grid-cols-2 gap-4 mb-10">
                                <ResultStat label="Percentage" value={`${examData.score.per}%`} sub={examData.score.per >= 40 ? 'PASS' : 'FAIL'} color={examData.score.per >= 40 ? 'text-green-600' : 'text-red-600'} />
                                <ResultStat label="Questions" value={`${examData.score.correct} / ${examData.score.total}`} sub="Accuracy" color="text-blue-900" />
                            </div>
                            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 text-left mb-10">
                                <h4 className="font-black text-blue-900 mb-4 uppercase text-xs tracking-wider border-b border-gray-200 pb-2">Candidate Details</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-8 text-xs font-bold">
                                    <div className="text-gray-500 flex justify-between">Student: <span className="text-gray-900 uppercase">{userState.name}</span></div>
                                    <div className="text-gray-500 flex justify-between">Subject: <span className="text-gray-900 uppercase">{userState.selectedSubject}</span></div>
                                    <div className="text-gray-500 flex justify-between">Center: <span className="text-gray-900 uppercase">{userState.centerName}</span></div>
                                    <div className="text-gray-500 flex justify-between">Date: <span className="text-gray-900">{new Date().toLocaleDateString()}</span></div>
                                </div>
                            </div>
                            <div className="flex flex-col md:flex-row gap-3 justify-center no-print">
                                <button onClick={() => window.print()} className="px-8 py-3.5 border-2 border-blue-900 text-blue-900 font-black rounded-xl hover:bg-blue-900 hover:text-white transition-all uppercase tracking-widest text-xs">Print Certified Copy</button>
                                <button onClick={() => setView('LOGIN')} className="px-8 py-3.5 bg-[#0f172a] text-white font-black rounded-xl hover:bg-red-600 transition-all uppercase tracking-widest text-xs">Exit To Login</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <div className="no-print"><Footer /></div>
        </div>
    );
};

const ResultStat = ({ label, value, sub, color }) => (
    <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-50 hover:shadow-xl transition-shadow">
        <p className="text-[10px] font-black text-gray-400 uppercase mb-2">{label}</p>
        <p className={`text-4xl font-black ${color}`}>{value}</p>
        <p className="text-xs font-bold text-gray-400 mt-2 uppercase tracking-wide">{sub}</p>
    </div>
);

export default OnlineExam;
