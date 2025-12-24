import React from 'react';
import loginBg from '../assets/login_bg.png';

const LoginSelection = () => {
    return (
        <div
            className="relative flex min-h-screen w-full items-center justify-center bg-cover bg-center bg-no-repeat p-4"
            style={{ backgroundImage: `url(${loginBg})` }}
        >
            {/* Overlay for better text contrast */}
            <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"></div>

            {/* Main Container */}
            <div className="relative z-10 w-full max-w-6xl animate-fade-in-up">

                {/* Header Title */}
                <h1 className="mb-12 text-center text-3xl font-extrabold text-white drop-shadow-md sm:text-4xl md:text-5xl">
                    Select Login Type
                </h1>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

                    {/* Card Component for reuse within the file to keep code clean */}
                    <LoginCard
                        title="Office"
                        colorClass="bg-orange-500"
                        delay="0ms"
                        icon={
                            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
                                <line x1="9" y1="22" x2="9" y2="22.01"></line>
                                <line x1="15" y1="22" x2="15" y2="22.01"></line>
                                <line x1="12" y1="22" x2="12" y2="22.01"></line>
                                <line x1="12" y1="2" x2="12" y2="22"></line>
                                <line x1="4" y1="10" x2="20" y2="10"></line>
                            </svg>
                        }
                    />

                    <LoginCard
                        title="Customer"
                        colorClass="bg-sky-500"
                        delay="150ms"
                        icon={
                            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                <circle cx="12" cy="7" r="4"></circle>
                            </svg>
                        }
                    />

                    <LoginCard
                        title="Accountant"
                        colorClass="bg-green-500"
                        delay="300ms"
                        icon={
                            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="12" y1="1" x2="12" y2="23"></line>
                                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                            </svg>
                        }
                    />

                    <LoginCard
                        title="Foundation"
                        colorClass="bg-purple-500"
                        delay="450ms"
                        icon={
                            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                        }
                    />

                </div>
            </div>
        </div>
    );
};

const LoginCard = ({ title, icon, colorClass, delay }) => {
    return (
        <div
            className="group animate-fade-in-up cursor-pointer overflow-hidden rounded-2xl border border-white/20 bg-white/40 p-1 shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:bg-white/50 hover:shadow-2xl hover:shadow-white/20"
            style={{ animationDelay: delay, animationFillMode: 'both' }}
        >
            <div className="flex h-full flex-col items-center justify-center rounded-xl bg-white/30 py-10 transition-colors group-hover:bg-white/40">
                <div className={`mb-6 flex h-20 w-20 items-center justify-center rounded-full text-white shadow-lg ${colorClass} bg-gradient-to-br from-white/20 to-transparent ring-4 ring-white/30 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110`}>
                    {icon}
                </div>
                <h2 className="text-xl font-bold text-gray-900">{title}</h2>
                <p className="mt-1 text-sm font-medium text-gray-700">Login</p>
            </div>
        </div>
    );
};

export default LoginSelection;
