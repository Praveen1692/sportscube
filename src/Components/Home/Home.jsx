import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Calendar,
    MapPin,
    Shield,
    Clock,
    Zap,
    Star,
    ChevronRight,
    Search,
    CheckCircle2,
    Trophy
} from 'lucide-react';

const Home = () => {
    const navigate = useNavigate();
    // Animation variants
    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 }
    };

    const staggerContainer = {
        animate: {
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const featuredSports = [
        {
            title: "Cricket Grounds",
            description: "Professional turf pitches for your next match.",
            image: "/images/hero.png",
            color: "from-emerald-400 to-emerald-600"
        },
        {
            title: "Football Turfs",
            description: "High-quality grass and artificial turfs.",
            image: "/images/football.png",
            color: "from-blue-400 to-blue-600"
        },
        {
            title: "Tennis Courts",
            description: "Modern hard-courts and clay courts.",
            image: "/images/tennis.png",
            color: "from-orange-400 to-orange-600"
        }
    ];

    const services = [
        {
            icon: <Shield className="w-8 h-8 text-emerald-500" />,
            title: "Secure Booking",
            description: "Safe and verified payment methods for all ground bookings."
        },
        {
            icon: <Zap className="w-8 h-8 text-yellow-500" />,
            title: "Instant Confirmation",
            description: "Get immediate booking confirmation and digital receipts."
        },
        {
            icon: <MapPin className="w-8 h-8 text-rose-500" />,
            title: "Nearby Locations",
            description: "Find the best sports facilities right in your neighborhood."
        }
    ];

    return (
        <div style={{ fontFamily: "roboto" }} className="min-h-screen bg-neutral-900 text-white selection:bg-emerald-500/30">
            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/images/hero.png"
                        alt="Sports Ground"
                        className="w-full h-full object-cover scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/60 to-transparent" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
                            Elevate Your <span className="text-emerald-500">Game</span>
                        </h1>
                        <p className="text-lg md:text-xl text-neutral-300 mb-8 max-w-2xl mx-auto font-light leading-relaxed">
                            Discover and book premium sports facilities in your city.
                            From local turfs to professional stadiums, we've got you covered.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => navigate('/booking')}
                                className="px-8 cursor-pointer py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full font-bold transition-all shadow-lg shadow-emerald-500/20"
                            >
                                Book a Ground
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 cursor-pointer py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-full font-bold transition-all border border-white/20"
                            >
                                How it Works
                            </motion.button>
                        </div>
                    </motion.div>
                </div>

                {/* Scrolly Indicator */}
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-50"
                >
                    <div className="w-1 h-12 bg-emerald-500 rounded-full blur-[1px]" />
                </motion.div>
            </section>

            {/* Stats Bar */}
            <section className="py-12 bg-neutral-800 border-y border-white/5">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { label: "Active Grounds", value: "2+" },
                            { label: "Happy Players", value: "2k+" },
                            { label: "Cities", value: "2" },
                            { label: "Bookings Daily", value: "200" }
                        ].map((stat, i) => (
                            <div key={i} className="text-center">
                                <p className="text-3xl font-black text-white mb-1">{stat.value}</p>
                                <p className="text-xs uppercase tracking-widest text-neutral-500 font-bold">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Sports */}
            <section className="py-24 max-w-7xl mx-auto px-4">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div>
                        <h2 className="text-4xl font-black mb-4 tracking-tight">Choice of <span className="text-emerald-500">Excellence</span></h2>
                        <p className="text-neutral-400 max-w-xl">Find specialized venues for your favorite sports with premium amenities and professional standards.</p>
                    </div>
                    <button className="flex items-center gap-2 text-emerald-500 font-bold hover:text-emerald-400 transition-colors uppercase tracking-wider text-sm">
                        View All Categories <ChevronRight className="w-4 h-4" />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {featuredSports.map((sport, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group relative overflow-hidden rounded-3xl bg-neutral-800 border border-white/10"
                        >
                            <div className="h-64 overflow-hidden">
                                <img
                                    src={sport.image}
                                    alt={sport.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                            <div className="p-8">
                                <h3 className="text-2xl font-bold mb-3">{sport.title}</h3>
                                <p className="text-neutral-400 text-sm mb-6 leading-relaxed">{sport.description}</p>
                                <button
                                    onClick={() => navigate('/booking')}
                                    className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold group-hover:bg-emerald-600 group-hover:border-emerald-500 transition-all"
                                >
                                    Browse Venues
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24 bg-neutral-950 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-black mb-4 tracking-tight">The Sportscube <span className="text-emerald-500">Experience</span></h2>
                        <p className="text-neutral-400 max-w-2xl mx-auto">We're not just a booking platform; we're your partner in game-day preparation.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {services.map((service, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                className="p-8 rounded-3xl bg-neutral-900 border border-white/5 hover:border-emerald-500/30 transition-all group"
                            >
                                <div className="mb-6 p-4 rounded-2xl bg-neutral-800 w-fit group-hover:bg-emerald-500/10 transition-colors">
                                    {service.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                                <p className="text-neutral-400 text-sm leading-relaxed">{service.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-24 max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-4xl font-black mb-8 tracking-tight">Ready to <span className="text-emerald-500">Dominate?</span></h2>
                        <div className="space-y-8">
                            {[
                                { step: "01", title: "Search Facilities", desc: "Browse through hundreds of venues near you by sport or location." },
                                { step: "02", title: "Select & Schedule", desc: "Pick your preferred time slot and check available amenities." },
                                { step: "03", title: "Confirm & Play", desc: "Pay securely and get instant directions to your game." }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex gap-6 items-start"
                                >
                                    <span className="text-3xl font-black text-emerald-500/20">{item.step}</span>
                                    <div>
                                        <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                                        <p className="text-neutral-400 leading-relaxed font-light">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                        <button className="mt-12 px-8 py-4 bg-emerald-600 rounded-2xl font-bold shadow-xl shadow-emerald-500/20 flex items-center gap-3">
                            Start Searching <Search className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="relative group">
                        <div className="absolute inset-0 bg-emerald-500/20 rounded-3xl blur-3xl group-hover:bg-emerald-500/30 transition-all" />
                        <img
                            src="/images/tennis.png"
                            alt="Tennis Action"
                            className="relative rounded-3xl border border-white/10 shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]"
                        />
                    </div>
                </div>
            </section>

            {/* Newsletter/CTA */}
            <section className="py-24 px-4">
                <div className="max-w-5xl mx-auto rounded-[3rem] bg-emerald-600 p-12 md:p-20 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                        <Trophy className="w-64 h-64 rotate-12" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-6 relative z-10">Become a Sportscube Member</h2>
                    <p className="text-emerald-100 mb-10 text-lg max-w-xl mx-auto relative z-10">Get early access to slots, exclusive discounts, and join tournament networks.</p>
                    <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 relative z-10">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 px-6 py-4 rounded-2xl bg-white text-neutral-900 border-none outline-none focus:ring-4 focus:ring-emerald-400/30"
                        />
                        <button className="px-8 py-4 bg-neutral-900 text-white rounded-2xl font-bold hover:bg-neutral-800 transition-all">
                            Join Now
                        </button>
                    </div>
                </div>
            </section>

            {/* Simple Footer */}
            <footer className="py-12 border-t border-white/5 text-center px-4">
                <p className="text-neutral-500 text-sm">&copy; 2025 Sportscube. All rights reserved. Designed for Champions.</p>
            </footer>
        </div>
    );
};

export default Home;
