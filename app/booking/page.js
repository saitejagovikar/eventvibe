'use client';
import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

const FEE = 20;

function BookingContent() {
    const searchParams = useSearchParams();
    const title = searchParams.get('title') || 'Rang Barse 2025';
    const date = searchParams.get('date') || 'March 14, 2025';
    const location = searchParams.get('location') || 'Hyderabad';
    const basePrice = parseInt((searchParams.get('price') || '499').replace(/[^\d]/g, ''), 10) || 499;

    const [selectedTicket, setSelectedTicket] = useState('general');
    const [qty, setQty] = useState(1);
    const [showToast, setShowToast] = useState(false);

    const ticketPrice = selectedTicket === 'vip' ? 999 : basePrice;
    const subtotal = ticketPrice * qty;
    const total = subtotal + FEE;

    return (
        <main className="min-h-screen relative pb-20">
            {/* Toast Message */}
            {showToast && (
                <div className="fixed inset-0 z-[999] flex items-center justify-center p-6">
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowToast(false)}></div>
                    <div className="relative bg-gray-900 border border-white/10 rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl">
                        <div className="text-5xl mb-4">😊</div>
                        <p className="text-white text-lg font-semibold leading-relaxed">
                            deal ok aithe payment integration kuda chesedham guru 😊
                        </p>
                        <button
                            onClick={() => setShowToast(false)}
                            className="mt-6 glow-button w-full"
                            style={{ padding: '12px' }}
                        >
                            Got it!
                        </button>
                    </div>
                </div>
            )}
            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pink-600 rounded-full mix-blend-screen filter blur-[150px] opacity-10 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600 rounded-full mix-blend-screen filter blur-[150px] opacity-10 pointer-events-none"></div>

            {/* Navbar */}
            <nav className="glass-nav flex justify-between items-center px-8 py-4 mb-10">
                <Link href="/" className="text-2xl font-black text-gradient gradient-orange-pink font-logo uppercase tracking-tight">EventVibe 🎉</Link>
                <Link href="/" className="text-sm font-medium hover:text-white text-gray-400 transition-colors flex items-center gap-2">
                    <span className="text-lg">←</span> Back
                </Link>
            </nav>

            <div className="max-w-6xl mx-auto px-4 relative z-10">

                {/* Page Heading */}
                <div className="text-center mb-10">
                    <h2 className="text-4xl md:text-5xl font-black mb-3">Secure Your <span className="text-gradient gradient-blue-purple">Tickets</span> 🎟️</h2>
                    <p className="text-gray-400">Fill in your details and prepare for an unforgettable night.</p>
                </div>

                {/* Two-col layout on desktop, form-only on mobile */}
                <div className="flex flex-col md:flex-row gap-8 items-start">

                    {/* LEFT — Event Details (desktop only) */}
                    <div className="hidden md:flex flex-col gap-6 w-80 shrink-0">
                        {/* Event Summary */}
                        <div className="glass-panel p-6 border-l-4" style={{ borderLeftColor: 'var(--neon-pink)' }}>
                            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                                style={{ background: "linear-gradient(135deg, var(--neon-orange), var(--neon-pink))" }}>
                                🎨
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
                            <div className="flex flex-col gap-2 text-sm text-gray-400">
                                <span>📅 {date}</span>
                                <span>📍 {location}</span>
                            </div>
                            <p className="font-black text-lg mt-4" style={{ color: 'var(--neon-pink)' }}>
                                from ₹{basePrice.toLocaleString()} / person
                            </p>
                        </div>

                        {/* Why EventVibe */}
                        <div className="glass-panel p-6 space-y-4">
                            <h4 className="text-sm font-bold text-gray-300 uppercase tracking-widest">Why EventVibe?</h4>
                            {[
                                { icon: '⚡', text: 'Instant WhatsApp confirmation' },
                                { icon: '🔒', text: '100% secure payments' },
                                { icon: '🎟️', text: 'Digital tickets, no waiting' },
                                { icon: '↩️', text: 'Easy cancellation policy' },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3 text-sm text-gray-400">
                                    <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0">{item.icon}</span>
                                    <span>{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT — Booking Form (always visible) */}
                    <div className="flex-1 glass-panel p-6 md:p-8 space-y-6 shadow-2xl">

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-300 mb-2">Full Name</label>
                                <input type="text" placeholder="Enter your full name" className="form-input" />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-300 mb-2">Phone Number</label>
                                <input type="tel" placeholder="+91 00000 00000" className="form-input" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-300 mb-2">Email Address</label>
                            <input type="email" placeholder="you@email.com" className="form-input" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-800/50">
                            {/* Ticket Type */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-300 mb-3">Ticket Type</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {[
                                        { id: 'general', label: 'General', price: basePrice, color: 'var(--neon-pink)' },
                                        { id: 'vip', label: 'VIP', price: 999, color: '#c084fc' },
                                    ].map((t) => (
                                        <button
                                            key={t.id}
                                            onClick={() => setSelectedTicket(t.id)}
                                            className={`ticket-selector text-left transition-all ${selectedTicket === t.id ? 'active' : ''}`}
                                        >
                                            <p className="font-bold text-white mb-1">{t.label}</p>
                                            <p className="text-sm font-black" style={{ color: t.color }}>₹{t.price}</p>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Quantity */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-300 mb-3">Number of Tickets</label>
                                <select
                                    className="form-input cursor-pointer"
                                    value={qty}
                                    onChange={(e) => setQty(Number(e.target.value))}
                                >
                                    {[1, 2, 3, 4, 5].map(n => (
                                        <option key={n} value={n}>{n} Ticket{n > 1 ? 's' : ''}</option>
                                    ))}
                                    <option value={10}>Group (10+)</option>
                                </select>
                            </div>
                        </div>

                        {/* Price Summary */}
                        <div className="bg-black/40 rounded-xl p-5 border border-gray-800">
                            <div className="flex justify-between text-sm text-gray-400 mb-3">
                                <span>{qty} x {selectedTicket === 'vip' ? 'VIP' : 'General'} Ticket</span>
                                <span className="text-white font-medium">₹{subtotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-400 mb-4">
                                <span>Convenience Fee &amp; Taxes</span>
                                <span className="text-white font-medium">₹{FEE}</span>
                            </div>
                            <div className="flex justify-between font-black text-xl border-t border-gray-700 pt-4">
                                <span className="text-white">Total Amount</span>
                                <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(90deg, #ff3366, #ff007f)' }}>
                                    ₹{total.toLocaleString()}
                                </span>
                            </div>
                        </div>

                        <button onClick={() => setShowToast(true)} className="glow-button w-full mt-4 flex items-center justify-center gap-3" style={{ padding: '18px', fontSize: '1.1rem' }}>
                            <span>Proceed to Pay</span> <span className="text-xl">🔒</span>
                        </button>

                        <p className="text-center text-gray-500 text-sm mt-4 tracking-wide font-medium">
                            100% Secure Payment • Instant WhatsApp Confirmation
                        </p>
                    </div>

                </div>
            </div>
        </main>
    );
}

export default function Booking() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-white">Loading...</div>}>
            <BookingContent />
        </Suspense>
    );
}