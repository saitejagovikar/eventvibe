'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function EventCard({ event }) {
    const [showModal, setShowModal] = useState(false);

    return (
        <>
            {/* The Main Card */}
            <div className="glass-panel event-card flex flex-col h-full bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-pink-500/30 transition-all duration-300 cursor-pointer" onClick={() => setShowModal(true)}>
                {/* Image Area - now full width */}
                <div className="relative w-full" style={{ paddingBottom: '80%' }}>
                    <Image src={event.image || '/hero-bg.png'} alt={event.title} fill className="object-cover transition-transform duration-500 hover:scale-110" />

                    {/* Fallback gradient if no image */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${event.gradient} opacity-20`} style={{ zIndex: 1 }}></div>

                    {/* Badge */}
                    <div className="absolute top-2 left-2 z-10">
                        <span className={`${event.badgeColor} text-white md:text-xs text-[10px] font-bold px-2 py-0.5 md:px-3 md:py-1 rounded-full shadow-lg`}>
                            {event.type}
                        </span>
                    </div>
                </div>

                {/* Content Area */}
                <div className="flex flex-col flex-1 px-3 pt-2 pb-3">
                    <h4 className="text-sm md:text-base font-semibold font-sans text-white mb-auto leading-snug truncate">{event.title}</h4>

                    {/* Bottom Row: Date + View Details - stack on small, row on md+ */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-4 pt-4 border-t border-white/10 gap-1">
                        <div className="flex items-center gap-1 text-[10px] md:text-xs text-gray-400">
                            <span>📅</span>
                            <p className="font-medium truncate">{event.date}</p>
                        </div>
                        <span className="text-[10px] md:text-xs font-bold text-orange-400 hover:text-orange-300 transition-colors uppercase tracking-wide">
                            View Details
                        </span>
                    </div>
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
                    <div
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        onClick={() => setShowModal(false)}
                    ></div>

                    <div className="relative bg-gray-950/90 backdrop-blur-xl border border-gray-800 rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden z-10 transform translate-y-0 scale-100 animate-in slide-in-from-bottom-5">
                        {/* Close button */}
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-black/50 hover:bg-black text-white rounded-full backdrop-blur z-20 transition-colors"
                        >
                            ✕
                        </button>

                        {/* Modal Image Header */}
                        <div className="relative w-full h-40 sm:h-48">
                            <Image src={event.image || '/hero-bg.png'} alt={event.title} fill className="object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 to-transparent"></div>

                            <div className="absolute bottom-4 left-6">
                                <span className={`${event.badgeColor} text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-lg`}>
                                    {event.type}
                                </span>
                            </div>
                        </div>

                        {/* Modal Content */}
                        <div className="p-5 sm:p-6 pt-2">
                            <h3 className="text-xl sm:text-2xl font-black text-white mb-4">{event.title}</h3>

                            <div className="flex flex-col gap-2 mb-5 bg-white/5 border border-white/10 p-4 rounded-xl">
                                <div className="flex items-center gap-3 text-sm text-gray-300">
                                    <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs">📅</span>
                                    <p className="font-medium text-white text-sm">{event.date}</p>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-gray-300">
                                    <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs">📍</span>
                                    <p className="font-medium text-white text-sm">{event.location}</p>
                                </div>
                            </div>

                            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
                                Get ready for the most spectacular event of the year! Enjoy amazing live performances,
                                delicious food, and an unforgettable atmosphere. Gather your friends and secure your spots before they sell out.
                            </p>

                            {/* Modal Footer / Booking section */}
                            <div className="flex justify-between items-center gap-4 bg-black/50 p-4 rounded-2xl border border-white/5 shadow-inner">
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-0.5">Price</span>
                                    <span className="text-xl sm:text-2xl font-black text-white">{event.price}</span>
                                </div>

                                <Link
                                    href={`/booking?title=${encodeURIComponent(event.title)}&date=${encodeURIComponent(event.date)}&location=${encodeURIComponent(event.location)}&price=${encodeURIComponent(event.price)}&type=${encodeURIComponent(event.type)}`}
                                    className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 shadow-lg shadow-orange-500/30 text-white font-bold py-2.5 px-6 rounded-full text-sm transition-all"
                                >
                                    Book Now 🎟️
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}