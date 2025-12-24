import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowLeft,
    CreditCard,
    QrCode,
    Upload,
    CheckCircle2,
    Copy,
    ShieldCheck,
    Info,
    FileText,
    Camera,
    Lock,
    Shield,
    Zap,
    ExternalLink
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AccountDetails = () => {
    const navigate = useNavigate();
    const [paymentMethod, setPaymentMethod] = useState('bank'); // 'bank' or 'qr'
    const [isUploaded, setIsUploaded] = useState(false);
    const [fileName, setFileName] = useState('');
    const [copiedField, setCopiedField] = useState(null);

    const bankDetails = {
        accountName: "Sportscube Elite Facilities PVT LTD",
        accountNumber: "50200012345678",
        ifscCode: "HDFC0001234",
        bankName: "HDFC Bank",
        branch: "Elite Sports Hub Branch"
    };

    const handleCopy = (text, field) => {
        navigator.clipboard.writeText(text);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
    };

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFileName(file.name);
            setIsUploaded(true);
        }
    };

    return (
        <div style={{ fontFamily: "roboto" }} className="min-h-screen bg-slate-950 text-slate-100 pb-20 selection:bg-emerald-500/30 selection:text-emerald-200 relative overflow-x-hidden">

            {/* Immersive Midnight Background */}







            <div className="relative z-10">
                {/* Premium Dark Header */}
                <header className="bg-slate-950/40 backdrop-blur-3xl border-b border-white/5 sticky top-0 z-50">
                    <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
                        <button
                            onClick={() => navigate('/booking')}
                            className="flex items-center gap-2 text-slate-400 hover:text-white transition-all group font-bold"
                        >
                            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            <span className="hidden sm:inline">Transaction Overview</span>
                            <span className="sm:hidden">Back</span>
                        </button>
                        <div className="text-xl md:text-2xl font-black italic tracking-tighter text-white">
                            MIDNIGHT<span className="text-emerald-500">PAY</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="hidden md:flex flex-col items-end">
                                <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest leading-none mb-1">Tunnel SSL v3</span>
                                <div className="flex items-center gap-1.5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                                    <span className="text-[11px] font-black text-emerald-400 uppercase tracking-tighter">Secure Handshake</span>
                                </div>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-white text-slate-950 flex items-center justify-center font-black shadow-2xl shadow-white/10">S</div>
                        </div>
                    </div>
                </header>

                <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 md:py-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-10 md:space-y-16"
                    >
                        {/* Title Section */}
                        <div className="text-center space-y-4">
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-2 shadow-[0_0_20px_rgba(16,185,129,0.1)]"
                            >
                                <Lock className="w-3 h-3" />
                                <span className="text-[9px] font-black uppercase tracking-[0.2em]">End-to-End Encrypted</span>
                            </motion.div>
                            <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-none text-white">Elite Checkout</h1>
                            <p className="text-slate-400 font-medium max-w-xl mx-auto text-sm md:text-lg leading-relaxed">
                                Complete your reservation via our secure midnight portal. Experience the fastest manual verification for elite venues.
                            </p>
                        </div>

                        {/* Payment Method Selector - Dark Styled */}
                        <div className="flex p-2 bg-white/5 backdrop-blur-3xl rounded-[2rem] border border-white/10 shadow-2xl max-w-md mx-auto relative z-20 overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-transparent pointer-events-none" />
                            <button
                                onClick={() => setPaymentMethod('bank')}
                                className={`flex-1 cursor-pointer flex items-center justify-center gap-3 py-4 rounded-[1.5rem] font-black transition-all relative z-10 ${paymentMethod === 'bank'
                                    ? "bg-white text-slate-950 shadow-[0_10px_30px_rgba(255,255,255,0.1)] scale-[1.02]"
                                    : "text-slate-400 hover:text-white hover:bg-white/5"
                                    }`}
                            >
                                <CreditCard className="w-4 h-4 md:w-5 md:h-5" />
                                <span className="text-[11px] md:text-xs uppercase tracking-wider">Bank Wire</span>
                            </button>
                            <button
                                onClick={() => setPaymentMethod('qr')}
                                className={`flex-1 cursor-pointer flex items-center justify-center gap-3 py-4 rounded-[1.5rem] font-black transition-all relative z-10 ${paymentMethod === 'qr'
                                    ? "bg-white text-slate-950 shadow-[0_10px_30px_rgba(255,255,255,0.1)] scale-[1.02]"
                                    : "text-slate-400 hover:text-white hover:bg-white/5"
                                    }`}
                            >
                                <QrCode className="w-4 h-4 md:w-5 md:h-5" />
                                <span className="text-[11px] md:text-xs uppercase tracking-wider">Instant UPI</span>
                            </button>
                        </div>

                        {/* Main Payment Architecture */}
                        <div className="grid lg:grid-cols-12 gap-8 items-start">
                            {/* Left Side: Details */}
                            <div className="lg:col-span-7">
                                <div className="bg-white/5 backdrop-blur-3xl rounded-[3.5rem] border border-white/10 p-6 md:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.5)] relative overflow-hidden group">
                                    <div className="absolute top-0 left-0 w-full h-[5px] bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-30" />
                                    <div className="absolute -top-24 -right-24 w-80 h-80 bg-emerald-500/5 rounded-full blur-[80px]" />

                                    <AnimatePresence mode="wait">
                                        {paymentMethod === 'bank' ? (
                                            <motion.div
                                                key="bank"
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: 20 }}
                                                className="space-y-10 relative z-10"
                                            >
                                                <div className="flex justify-between items-start">
                                                    <div className="space-y-2">
                                                        <h3 className="text-3xl font-black tracking-tight text-white italic">Beneficiary Info</h3>
                                                        <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-[0.3em]">Verified Merchant Account</p>
                                                    </div>
                                                    <div className="p-4 bg-white/5 rounded-3xl border border-white/10 shrink-0">
                                                        <ShieldCheck className="w-8 h-8 text-emerald-500" />
                                                    </div>
                                                </div>

                                                <div className="grid gap-5">
                                                    {[
                                                        { label: "Elite Account Holder", value: bankDetails.accountName, key: 'name' },
                                                        { label: "Account ID Number", value: bankDetails.accountNumber, key: 'acc' },
                                                        { label: "IFSC Routing Code", value: bankDetails.ifscCode, key: 'ifsc' },
                                                        { label: "Bank Institution", value: `${bankDetails.bankName}, ${bankDetails.branch}`, key: 'bank' }
                                                    ].map((item) => (
                                                        <div key={item.key} className="flex flex-col gap-2 group/item">
                                                            <span className="text-[9px] font-black uppercase text-slate-500 tracking-widest ml-1">{item.label}</span>
                                                            <div className="flex items-center justify-between p-5 md:p-6 bg-black/40 rounded-3xl border border-white/5 group-hover/item:border-emerald-500/50 group-hover/item:bg-white/5 transition-all duration-500">
                                                                <span className="font-bold text-slate-100 break-all text-sm md:text-lg tracking-tight">{item.value}</span>
                                                                <button
                                                                    onClick={() => handleCopy(item.value, item.key)}
                                                                    className={`p-3 rounded-2xl transition-all flex items-center gap-2 shrink-0 ${copiedField === item.key ? "bg-emerald-500/20 text-emerald-400" : "bg-white/5 text-slate-500 hover:text-white hover:bg-white/10"
                                                                        }`}
                                                                >
                                                                    {copiedField === item.key ? (
                                                                        <CheckCircle2 className="w-4 h-4" />
                                                                    ) : (
                                                                        <Copy className="w-4 h-4" />
                                                                    )}
                                                                    <span className="text-[9px] font-black uppercase hidden sm:inline tracking-widest">
                                                                        {copiedField === item.key ? "Locked" : "Copy"}
                                                                    </span>
                                                                </button>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        ) : (
                                            <motion.div
                                                key="qr"
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: 20 }}
                                                className="space-y-12 text-center relative z-10 py-6"
                                            >
                                                <div className="flex flex-col items-center gap-6">
                                                    <div className="w-24 h-24 rounded-[2rem] bg-emerald-500/10 text-emerald-400 flex items-center justify-center shadow-[0_0_40px_rgba(16,185,129,0.2)] border border-emerald-500/20 relative animate-bounce-slow">
                                                        <QrCode className="w-12 h-12" />
                                                        <div className="absolute top-2 right-2 w-3 h-3 bg-emerald-500 rounded-full animate-ping" />
                                                    </div>
                                                    <div className="space-y-3">
                                                        <h3 className="text-3xl font-black text-white italic">Scan to Secure</h3>
                                                        <p className="text-slate-400 text-sm max-w-[320px] mx-auto leading-relaxed font-medium">
                                                            Point your UPI camera at the encrypted code below. Transaction happens over private gateways.
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="relative inline-block p-8 md:p-10 bg-white/5 rounded-[4rem] border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.4)] group/qr overflow-hidden">
                                                    <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-transparent opacity-0 group-hover/qr:opacity-100 transition-opacity duration-1000" />
                                                    <div className="w-64 h-64 md:w-72 md:h-72 bg-slate-900 rounded-[2.5rem] flex items-center justify-center border border-white/10 relative overflow-hidden group/box">
                                                        <div className="flex flex-col items-center gap-4 text-slate-700">
                                                            <Camera className="w-16 h-16 opacity-30" />
                                                            <span className="text-[10px] font-black uppercase tracking-[0.4em] py-2 px-5 bg-black/40 rounded-full text-slate-500 border border-white/5">DYNAMIC QR</span>
                                                        </div>
                                                        <div className="absolute inset-6 border-2 border-emerald-500/10 rounded-3xl" />

                                                        {/* Scanning Laser Effect Improved */}
                                                        <motion.div
                                                            animate={{ top: ["5%", "95%", "5%"] }}
                                                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                                            className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent shadow-[0_0_15px_rgba(16,185,129,1)] z-20"
                                                        />
                                                    </div>

                                                    <div className="mt-8 flex items-center justify-center gap-3 px-6 py-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                                                        <ShieldCheck className="w-5 h-5 text-emerald-400" />
                                                        <span className="text-[11px] font-black uppercase text-emerald-400 tracking-[0.1em]">PCI DSS COMPLIANT</span>
                                                    </div>
                                                </div>

                                                <div className="bg-white/5 px-8 py-5 rounded-[2rem] inline-flex items-center gap-5 border border-white/10 group/id cursor-pointer overflow-hidden relative">
                                                    <div className="absolute inset-0 bg-emerald-500/5 translate-y-full group-hover/id:translate-y-0 transition-transform duration-500" />
                                                    <div className="flex flex-col items-start gap-1 relative z-10">
                                                        <span className="text-[9px] font-black uppercase text-slate-500 tracking-widest">Global UPI Handler</span>
                                                        <span className="font-black text-white text-lg tracking-tight">sportscube@paytm</span>
                                                    </div>
                                                    <button
                                                        onClick={() => handleCopy("sportscube@paytm", 'upi')}
                                                        className="p-3 bg-white/10 hover:bg-emerald-500 hover:text-slate-950 rounded-2xl transition-all relative z-10"
                                                    >
                                                        {copiedField === 'upi' ? <CheckCircle2 className="w-5 h-5" /> : <ExternalLink className="w-5 h-5" />}
                                                    </button>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>

                            {/* Right Side: Upload & Trust */}
                            <div className="lg:col-span-5 space-y-8">
                                {/* Receipt Upload Center */}
                                <div className="bg-white/5 backdrop-blur-3xl rounded-[3.5rem] border border-white/10 p-8 md:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.5)] flex flex-col gap-10">
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-2xl bg-white text-slate-950 flex items-center justify-center font-black italic shadow-2xl">02</div>
                                            <h2 className="text-2xl font-black text-white italic">Confirm Transfer</h2>
                                        </div>
                                        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest leading-loose">
                                            Our AI verified system requires a visual proof of transaction success.
                                        </p>
                                    </div>

                                    <label className={`block flex-1 cursor-pointer group transition-all`}>
                                        <input
                                            type="file"
                                            className="hidden"
                                            accept="image/*"
                                            onChange={handleFileUpload}
                                        />
                                        <div className={`h-64 border-2 border-dashed rounded-[3rem] p-10 flex flex-col items-center justify-center gap-6 transition-all duration-700 ${isUploaded
                                            ? "bg-emerald-500/20 border-emerald-500/60 shadow-[0_0_40px_rgba(16,185,129,0.2)]"
                                            : "bg-black/40 border-white/10 group-hover:border-emerald-500/50 group-hover:bg-white/5"
                                            }`}>
                                            <motion.div
                                                animate={isUploaded ? { scale: [1, 1.2, 1], rotate: [0, 360, 0] } : {}}
                                                className={`w-24 h-24 rounded-[2.2rem] flex items-center justify-center shadow-2xl transition-all duration-700 ${isUploaded ? "bg-emerald-500 text-white shadow-emerald-500/40" : "bg-white/5 text-slate-600 group-hover:text-emerald-400 group-hover:scale-110"
                                                    }`}
                                            >
                                                {isUploaded ? <CheckCircle2 className="w-12 h-12" /> : <Upload className="w-12 h-12" />}
                                            </motion.div>
                                            <div className="text-center space-y-2">
                                                <p className={`text-lg font-black tracking-tight transition-colors ${isUploaded ? "text-white" : "text-slate-200"}`}>
                                                    {isUploaded ? "Payload Received" : "Sync Receipt"}
                                                </p>
                                                <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] transition-all ${isUploaded ? "bg-emerald-500 text-white" : "bg-white/5 text-slate-500"
                                                    }`}>
                                                    {isUploaded ? fileName : "Max Payload 12MB"}
                                                </div>
                                            </div>
                                        </div>
                                    </label>

                                    {/* Midnight Trust Badges */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-5 bg-white/5 rounded-3xl border border-white/5 flex flex-col items-center text-center gap-3 group/badge hover:bg-emerald-500/5 transition-colors">
                                            <Shield className="w-6 h-6 text-emerald-500 group-hover:scale-110 transition-transform" />
                                            <div className="flex flex-col">
                                                <span className="text-[10px] font-black text-white uppercase tracking-widest">Protection</span>
                                                <span className="text-[8px] text-slate-500 font-bold uppercase">Escrow Enabled</span>
                                            </div>
                                        </div>
                                        <div className="p-5 bg-white/5 rounded-3xl border border-white/5 flex flex-col items-center text-center gap-3 group/badge hover:bg-blue-500/5 transition-colors">
                                            <Zap className="w-6 h-6 text-blue-500 group-hover:scale-110 transition-transform" />
                                            <div className="flex flex-col">
                                                <span className="text-[10px] font-black text-white uppercase tracking-widest">Verification</span>
                                                <span className="text-[8px] text-slate-500 font-bold uppercase">10m Approval</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Execute Action Section */}
                        <div className="max-w-3xl mx-auto w-full pt-4">
                            <motion.button
                                whileHover={isUploaded ? { scale: 1.02, y: -5 } : {}}
                                whileTap={isUploaded ? { scale: 0.98 } : {}}
                                disabled={!isUploaded}
                                onClick={() => {
                                    alert("Verification request acknowledged. Your elite session is being prioritized. Look for an SMS confirmation within 10 minutes.");
                                    navigate('/');
                                }}
                                className={`group cursor-pointer w-full py-8 md:py-10 rounded-[3rem] font-black tracking-tighter transition-all flex items-center justify-center gap-5 overflow-hidden relative ${isUploaded
                                    ? "bg-emerald-600 text-white shadow-[0_20px_50px_rgba(16,185,129,0.3)]"
                                    : "bg-slate-900 text-slate-700 cursor-not-allowed border border-white/5"
                                    }`}
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
                                <span className="uppercase tracking-[0.1em] text-xl md:text-3xl italic">Request Deployment</span>
                                <CheckCircle2 className={`w-8 h-8 md:w-10 md:h-10 ${!isUploaded && 'opacity-20'}`} />
                            </motion.button>

                            <div className="mt-12 flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
                                {[
                                    { icon: Lock, label: "SSL SECURE" },
                                    { icon: ShieldCheck, label: "ELITE VERIFIED" },
                                    { icon: CreditCard, label: "ENCRYPTED GATEWAY" },
                                    { icon: Zap, label: "PRIORITY PROCESSING" }
                                ].map((badge, idx) => (
                                    <div key={idx} className="flex items-center gap-2">
                                        <badge.icon className="w-4 h-4 text-white" />
                                        <span className="text-[10px] font-black tracking-[0.2em] text-white uppercase">{badge.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </main>
            </div>

            <style>{`
                @keyframes bounce-slow {
                    0%, 100% { transform: translateY(0) }
                    50% { transform: translateY(-10px) }
                }
                .animate-bounce-slow {
                    animation: bounce-slow 4s ease-in-out infinite;
                }
            `}</style>
        </div>
    );
};

export default AccountDetails;