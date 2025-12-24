import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Calendar,
    Clock,
    MapPin,
    ChevronRight,
    Star,
    Info,
    ShieldCheck,
    CreditCard,
    User,
    ArrowLeft
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Booking = () => {
    const navigate = useNavigate();
    const [selectedSport, setSelectedSport] = useState('Cricket');
    const [selectedGround, setSelectedGround] = useState(null);
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedTime, setSelectedTime] = useState(null);

    const groundPrice = selectedGround?.price || 0;

    const grounds = {
        Cricket: [
            { id: 1, name: "Lord's Elite Turf", location: "Downtown Sports Complex", price: 1200, rating: 4.8, image: "/images/hero.png" },
            { id: 2, name: "Emerald Oval", location: "Westside Greenery", price: 1000, rating: 4.5, image: "/images/hero.png" }
        ],
        Football: [
            { id: 3, name: "Stamford Bridge Turf", location: "North Wing", price: 1500, rating: 4.9, image: "/images/football.png" },
            { id: 4, name: "Sunset Arena", location: "East Coastal", price: 800, rating: 4.2, image: "/images/football.png" }
        ],
        Tennis: [
            { id: 5, name: "Blue Sky Arena", location: "Skyline Roof", price: 600, rating: 4.7, image: "/images/tennis.png" },
            { id: 6, name: "Clay Court Central", location: "Old Town", price: 500, rating: 4.4, image: "/images/tennis.png" }
        ]
    };

    const timeSlots = [
        "06:00 AM - 07:00 AM", "07:00 AM - 08:00 AM", "08:00 AM - 09:00 AM",
        "04:00 PM - 05:00 PM", "05:00 PM - 06:00 PM", "06:00 PM - 07:00 PM",
        "07:00 PM - 08:00 PM", "08:00 PM - 09:00 PM", "09:00 PM - 10:00 PM"
    ];

    const generateDates = () => {
        const dates = [];
        const today = new Date();
        for (let i = 0; i < 7; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i);
            dates.push({
                day: date.toLocaleDateString('en-US', { weekday: 'short' }),
                date: date.getDate(),
                full: date.toDateString()
            });
        }
        return dates;
    };

    const dates = generateDates();

    return (
        <div style={{ fontFamily: "roboto" }} className="min-h-screen bg-white text-slate-900 pb-20 selection:bg-emerald-100 selection:text-emerald-900 relative">
            {/* Background Image with Premium Overlay */}
            <div className="fixed inset-0 z-0">
                <img
                    src="/images/hero.png"
                    className="w-full h-full object-cover opacity-20"
                    alt=""
                />
                <div className="absolute inset-0 bg-gradient-to-b from-slate-50/80 via-white/40 to-slate-50/80 backdrop-blur-[2px]" />
            </div>

            <div className="relative z-10">
                {/* Premium Header */}
                <header className="bg-white/80 backdrop-blur-2xl border-b border-slate-200 sticky top-0 z-50">
                    <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
                        <button
                            onClick={() => navigate('/')}
                            className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-all group font-bold cursor-pointer"
                        >
                            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            <span className="hidden sm:inline">Back to Overview</span>
                            <span className="sm:hidden">Back</span>
                        </button>
                        <div className="text-2xl font-black italic tracking-tighter text-slate-900">
                            SPORTS<span className="text-emerald-600">CUBE</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="hidden md:flex flex-col items-end">
                                <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Logged in as</span>
                                <span className="text-sm font-bold">Pro Member</span>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-black">S</div>
                        </div>
                    </div>
                </header>

                <main className="max-w-7xl mx-auto px-4 py-8 md:py-20">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">

                        {/* Left Column: Selection Flow */}
                        <div className="lg:col-span-2 space-y-20">

                            {/* Step 1: Sport Selection */}
                            <section>
                                <div className="flex items-center gap-4 mb-8">
                                    <span className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black italic shadow-xl shadow-slate-900/20">01</span>
                                    <h2 className="text-3xl font-black tracking-tight">Choose Your Sport</h2>
                                </div>
                                <div className="flex flex-wrap gap-3 md:gap-4">
                                    {Object.keys(grounds).map((sport) => (
                                        <button
                                            key={sport}
                                            onClick={() => {
                                                setSelectedSport(sport);
                                                setSelectedGround(null);
                                            }}
                                            className={`px-6 md:px-10 py-3 md:py-5 rounded-2xl md:rounded-[1.5rem] font-black text-sm md:text-lg border-2 transition-all whitespace-nowrap cursor-pointer ${selectedSport === sport
                                                ? "bg-emerald-600 border-emerald-600 text-white shadow-2xl shadow-emerald-600/30 translate-y-1"
                                                : "bg-white border-slate-100 text-slate-400 hover:bg-slate-50 hover:border-slate-200"
                                                }`}
                                        >
                                            {sport}
                                        </button>
                                    ))}
                                </div>
                            </section>

                            {/* Step 2: Venue Selection */}
                            <section>
                                <div className="flex items-center gap-4 mb-8">
                                    <span className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black italic shadow-xl shadow-slate-900/20">02</span>
                                    <h2 className="text-3xl font-black tracking-tight">Select Elite Venue</h2>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                    {grounds[selectedSport].map((ground) => (
                                        <motion.div
                                            key={ground.id}
                                            onClick={() => setSelectedGround(ground)}
                                            whileHover={{ y: -10 }}
                                            whileTap={{ scale: 0.98 }}
                                            className={`cursor-pointer rounded-[2.5rem] p-5 border-2 transition-all relative group overflow-hidden ${selectedGround?.id === ground.id
                                                ? "bg-white border-emerald-500 shadow-2xl shadow-emerald-500/10 ring-4 ring-emerald-500/5"
                                                : "bg-white border-slate-100 hover:border-slate-200 shadow-xl shadow-slate-200/40"
                                                }`}
                                        >
                                            <div className="relative aspect-[4/3] mb-6 overflow-hidden rounded-[2rem]">
                                                <img src={ground.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="" />
                                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
                                                    <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                                                    <span className="text-xs font-black">{ground.rating}</span>
                                                </div>
                                            </div>
                                            <div className="px-2">
                                                <div className="flex justify-between items-start mb-2">
                                                    <h3 className="font-black text-xl text-slate-900 pr-2">{ground.name}</h3>
                                                    <div className="text-right">
                                                        <p className="text-emerald-600 font-black text-xl leading-none">₹{ground.price}</p>
                                                        <p className="text-[10px] uppercase font-bold text-slate-400 mt-1">per hr</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-4 text-slate-400">
                                                    <p className="text-sm font-medium flex items-center gap-1.5">
                                                        <MapPin className="w-4 h-4 text-emerald-600" /> {ground.location}
                                                    </p>
                                                </div>
                                            </div>
                                            {selectedGround?.id === ground.id && (
                                                <div className="absolute top-6 left-6 bg-emerald-600 text-white rounded-2xl px-4 py-2 text-xs font-black flex items-center gap-2 shadow-xl animate-fade-in-up">
                                                    <ShieldCheck className="w-4 h-4" /> SELECTED
                                                </div>
                                            )}
                                        </motion.div>
                                    ))}
                                </div>
                            </section>

                            {/* Step 3 & 4: Timeline */}
                            <AnimatePresence>
                                {selectedGround && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 40 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 40 }}
                                        className="space-y-20"
                                    >
                                        <section>
                                            <div className="flex items-center gap-4 mb-8">
                                                <span className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black italic shadow-xl shadow-slate-900/20">03</span>
                                                <h2 className="text-3xl font-black tracking-tight">Pick a Date</h2>
                                            </div>
                                            <div className="flex flex-wrap gap-3 md:gap-4">
                                                {dates.map((d, i) => (
                                                    <button
                                                        key={i}
                                                        onClick={() => setSelectedDate(d.full)}
                                                        className={`min-w-[70px] md:min-w-[100px] cursor-pointer p-4 md:p-6 rounded-[1.5rem] md:rounded-[2rem] flex flex-col items-center transition-all border-2 ${selectedDate === d.full
                                                            ? "bg-slate-900 border-slate-900 text-white shadow-2xl shadow-slate-900/30 translate-y-2"
                                                            : "bg-white border-slate-100 text-slate-400 hover:border-slate-200"
                                                            }`}
                                                    >
                                                        <span className="text-[10px] uppercase font-black tracking-[0.2em] mb-1 md:mb-2">{d.day}</span>
                                                        <span className="text-xl md:text-3xl font-black leading-none">{d.date}</span>
                                                    </button>
                                                ))}
                                            </div>
                                        </section>

                                        <section>
                                            <div className="flex items-center gap-4 mb-8">
                                                <span className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black italic shadow-xl shadow-slate-900/20">04</span>
                                                <h2 className="text-3xl font-black tracking-tight">Select Slot</h2>
                                            </div>
                                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                                {timeSlots.map((slot) => (
                                                    <button
                                                        key={slot}
                                                        onClick={() => setSelectedTime(slot)}
                                                        className={`py-5 px-6 rounded-2xl border-2 font-bold cursor-pointer text-sm transition-all ${selectedTime === slot
                                                            ? "bg-emerald-600 border-emerald-600 text-white shadow-xl shadow-emerald-600/20"
                                                            : "bg-white border-slate-100 text-slate-600 hover:bg-slate-50 hover:border-slate-200"
                                                            }`}
                                                    >
                                                        {slot}
                                                    </button>
                                                ))}
                                            </div>
                                        </section>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Right Column: Premium Summary Sidebar */}
                        <div className="lg:col-span-1">
                            <div className="bg-white/80 backdrop-blur-xl border border-slate-200 rounded-[2rem] md:rounded-[3rem] p-6 md:p-10 lg:sticky lg:top-32 shadow-3xl shadow-slate-200/50">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-[60px] -translate-y-1/2 translate-x-1/2" />

                                <div className="flex items-center gap-3 mb-10 text-slate-900">
                                    <Clock className="w-5 h-5 text-emerald-600" />
                                    <h3 className="text-xl font-black uppercase tracking-tight">Review Booking</h3>
                                </div>

                                <div className="space-y-6 mb-12">
                                    <div className="flex flex-col gap-1 pb-4 border-b border-slate-100">
                                        <span className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Sport Category</span>
                                        <span className="font-black text-xl text-slate-900">{selectedSport}</span>
                                    </div>
                                    <div className="flex flex-col gap-1 pb-4 border-b border-slate-100">
                                        <span className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Selected Location</span>
                                        <span className="font-black text-lg text-slate-900 truncate">{selectedGround?.name || "Pending Selection"}</span>
                                        <span className="text-xs text-slate-400 font-medium">{selectedGround?.location || "—"}</span>
                                    </div>
                                    <div className="flex gap-6 pb-4 border-b border-slate-100">
                                        <div className="flex-1 flex flex-col gap-1">
                                            <span className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Date</span>
                                            <span className="font-black text-lg text-slate-900">{selectedDate ? new Date(selectedDate).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }) : "—"}</span>
                                        </div>
                                        <div className="flex-1 flex flex-col gap-1 text-right">
                                            <span className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Time Slot</span>
                                            <span className="font-black text-lg text-slate-900">{selectedTime ? selectedTime.split(' ')[0] : "—"}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4 mb-12">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500 font-medium">Facility Usage Fee</span>
                                        <span className="text-slate-900 font-black">₹{selectedGround?.price || 0}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500 font-medium">Service & Maintenance</span>
                                        <span className="text-slate-900 font-black">₹50</span>
                                    </div>
                                    <div className="pt-6 border-t-2 border-slate-900 flex justify-between items-baseline">
                                        <span className="text-slate-900 font-black text-2xl uppercase tracking-tighter">Total Due</span>
                                        <span className="text-emerald-600 font-black text-3xl tracking-tighter">₹{(selectedGround?.price || 0) + (selectedGround ? 50 : 0)}</span>
                                    </div>
                                </div>

                                <button
                                    disabled={!selectedGround || !selectedDate || !selectedTime}
                                    onClick={() => navigate('/payment')}
                                    className={`w-full cursor-pointer py-6 rounded-[2rem] font-black text-xl tracking-tight transition-all relative z-10 ${selectedGround && selectedDate && selectedTime
                                        ? "bg-slate-900 text-white shadow-2xl shadow-slate-900/20 hover:bg-emerald-600 active:scale-[0.98]"
                                        : "bg-slate-100 text-slate-300 cursor-not-allowed border border-slate-200"
                                        }`}
                                >
                                    Confirm & Secure Pay
                                </button>

                                <div className="flex flex-col items-center gap-4 mt-10">
                                    <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-100 rounded-2xl">
                                        <ShieldCheck className="w-5 h-5 text-emerald-600" />
                                        <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Verified Venue Guarantee</span>
                                    </div>
                                    <p className="text-[10px] text-slate-400 font-medium text-center max-w-[200px]">By clicking confirm, you agree to our terms of service and facility rules.</p>
                                </div>
                            </div>
                        </div>

                        {/* Mobile: Floating Checkout Experience */}
                        <AnimatePresence>
                            {selectedGround && selectedDate && selectedTime && (
                                <motion.div
                                    initial={{ y: 100, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    exit={{ y: 100, opacity: 0 }}
                                    className="fixed bottom-8 left-6 right-6 z-[60] lg:hidden"
                                >
                                    <button
                                        className="w-full h-20 bg-slate-900 text-white rounded-[2rem] flex items-center justify-between px-8 shadow-4xl shadow-slate-900/40 border border-white/10"
                                    >
                                        <div className="flex flex-col items-start leading-none">
                                            <span className="text-[10px] font-black uppercase text-slate-400 mb-1">Pay Total</span>
                                            <span className="text-2xl font-black text-white">₹{groundPrice + 50}</span>
                                        </div>
                                        <div className="flex items-center gap-3 font-black text-emerald-400 tracking-[0.1em] uppercase text-sm">
                                            Secure Checkout <ChevronRight className="w-6 h-6" />
                                        </div>
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>

                    </div>
                </main>
            </div>
        </div>
    );
};

export default Booking;