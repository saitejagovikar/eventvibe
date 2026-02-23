'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <>
            <nav className={`fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-5 md:px-8 py-4 transition-all duration-300 ${scrolled || menuOpen
                ? 'bg-black/95 backdrop-blur-md shadow-lg shadow-black/50'
                : 'bg-transparent'
                }`}>
                <h1 className="text-xl md:text-2xl font-black text-gradient gradient-orange-pink tracking-tight font-logo uppercase">
                    EventVibe<span style={{ color: 'white' }}>🎉</span>
                </h1>

                {/* Desktop Nav Links */}
                <div className="hidden md:flex gap-8 text-sm font-semibold tracking-wide text-gray-300">
                    <a href="#events" className="hover:text-white transition-colors">Events</a>
                    <a href="#about" className="hover:text-white transition-colors">About</a>
                    <a href="#contact" className="hover:text-white transition-colors">Contact</a>
                </div>
                <div className="hidden md:block">
                    <a href="#events" className="glow-button" style={{ padding: '10px 22px' }}>Book Now</a>
                </div>

                {/* Mobile Hamburger */}
                <button
                    className="md:hidden flex flex-col justify-center gap-1.5 p-2"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle Menu"
                >
                    <span className={`block w-6 h-0.5 bg-white transition-all duration-300 origin-center ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                    <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`}></span>
                    <span className={`block w-6 h-0.5 bg-white transition-all duration-300 origin-center ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                </button>
            </nav>

            {/* Mobile Fullscreen Menu */}
            <div className={`fixed inset-0 z-40 bg-black/97 flex flex-col items-center justify-center gap-10 transition-all duration-400 md:hidden ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
                <a href="#events" onClick={() => setMenuOpen(false)} className="text-3xl font-black text-white hover:text-orange-400 transition-colors">Events</a>
                <a href="#about" onClick={() => setMenuOpen(false)} className="text-3xl font-black text-white hover:text-orange-400 transition-colors">About</a>
                <a href="#contact" onClick={() => setMenuOpen(false)} className="text-3xl font-black text-white hover:text-orange-400 transition-colors">Contact</a>
                <a href="#events" onClick={() => setMenuOpen(false)} className="glow-button mt-4" style={{ padding: '14px 40px', fontSize: '1.1rem' }}>Book Now 🎟️</a>
            </div>
        </>
    )
}