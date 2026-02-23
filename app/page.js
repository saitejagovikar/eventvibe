import Link from 'next/link';
import Image from 'next/image';
import Navbar from './components/navbar';
import EventsSection from './components/EventsSection';

export default function Home() {
  const events = [
    {
      id: 1,
      title: "Rang Barse 2025",
      type: "HOLI SPECIAL",
      date: "March 14, 2025",
      location: "Hyderabad",
      price: "₹499",
      image: "/holi.png",       // 👈 put your image in /public/holi.jpg
      badgeColor: "bg-orange-500",
      gradient: "from-orange-500 to-pink-500"
    },
    {
      id: 2,
      title: "Bass Drop Night",
      type: "DJ NIGHT",
      date: "March 22, 2025",
      location: "Hyderabad",
      price: "₹799",
      image: "/club.png",         // 👈 put your image in /public/dj.jpg
      badgeColor: "bg-cyan-500",
      gradient: "from-blue-600 to-purple-600"
    },
    {
      id: 3,
      title: "Neon Glow Party",
      type: "PARTY",
      date: "April 5, 2025",
      location: "Hyderabad",
      price: "₹999",
      image: "/dj.png ",       // 👈 put your image in /public/neon.jpg
      badgeColor: "bg-green-500",
      gradient: "from-cyan-400 to-green-400"
    },
  ]

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center text-center px-4 overflow-hidden" style={{ minHeight: '100vh' }}>
        <div className="absolute inset-0 z-0">
          <Image src="/hero-bg.png" alt="Hero" fill className="object-cover blur-[1px] scale-105" priority />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* Floating decorations */}

        <div className="relative z-10 flex flex-col items-center px-4">

          <h2 className="text-5xl md:text-8xl font-black mb-6 tracking-tighter text-white leading-tight"
            style={{ textShadow: '0 0 40px rgba(255,255,255,0.2)' }}>
            Experience<br />The <span className="bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">Vibe</span>
          </h2>
          <p className="text-lg md:text-2xl text-white/80 mb-10 max-w-xl font-light">
            Holi parties, epic DJ nights, and unforgettable memories — all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="#events"
              className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-bold px-8 py-4 rounded-full text-lg transition-all shadow-lg shadow-orange-500/30">
              Explore Events 🎟️
            </Link>
            <Link href="#contact"
              className="border border-white/30 hover:bg-white/10 text-white font-bold px-8 py-4 rounded-full text-lg transition-all backdrop-blur">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <EventsSection events={events} />

      {/* Why Us */}
      <section id="about" className="py-24 px-4 md:px-8 bg-[#020202] relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-pink-600/10 rounded-full mix-blend-screen filter blur-[150px] pointer-events-none transform -translate-y-1/2 -translate-x-1/2"></div>
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-orange-600/10 rounded-full mix-blend-screen filter blur-[150px] pointer-events-none transform -translate-y-1/2 translate-x-1/2"></div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-sm md:text-base font-bold text-orange-400 tracking-[0.2em] uppercase mb-4">The Premium Choice</h2>
            <h3 className="text-4xl md:text-6xl font-black">
              Why <span className="text-transparent bg-clip-text gradient-orange-pink">Choose Us?</span>
            </h3>
            <p className="text-gray-400 mt-6 max-w-2xl mx-auto font-light text-lg">We don&apos;t just sell tickets. We curate unforgettable experiences with zero hassle and maximum security.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
                ),
                title: 'Curated Events',
                desc: 'Every event on our platform is handpicked and rigorously vetted to guarantee a phenomenal, high-end experience.',
                color: 'text-orange-400',
                bgGlow: 'bg-orange-400/10'
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                ),
                title: 'Lightning Fast',
                desc: 'Book your spots in seconds. Receive your digital tickets and instant confirmations directly on WhatsApp immediately.',
                color: 'text-pink-400',
                bgGlow: 'bg-pink-400/10'
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                ),
                title: '100% Secure',
                desc: 'Your payments are protected with state-of-the-art encryption. Enjoy our seamless, no-questions-asked instant refund policy.',
                color: 'text-blue-400',
                bgGlow: 'bg-blue-400/10'
              },
            ].map((item, i) => (
              <div key={i} className="group relative glass-panel bg-white/5 border-white/5 p-8 md:p-10 transition-all duration-500 hover:-translate-y-2 hover:bg-white/10 hover:border-white/20">
                {/* Glowing Icon Container */}
                <div className={`w-16 h-16 rounded-2xl ${item.bgGlow} ${item.color} flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(255,255,255,0.05)] group-hover:scale-110 transition-transform duration-500`}>
                  {item.icon}
                </div>

                <h4 className="text-xl md:text-2xl font-bold mb-4 text-white transition-all duration-300">{item.title}</h4>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed font-light">{item.desc}</p>

                {/* Subtle bottom border accent */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-orange-500 to-pink-500 transition-all duration-500 group-hover:w-full"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="relative border-t border-gray-800 py-12 text-center bg-gray-950">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-black bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent mb-4 font-logo uppercase tracking-tight">EventVibe 🎉</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8 mb-6 text-gray-400 text-sm">
            <p className="hover:text-white transition-colors cursor-pointer">📞 +91 98765 43210</p>
            <p className="hover:text-white transition-colors cursor-pointer">📧 hello@eventvibe.in</p>
          </div>
          <Link href="/admin" target="_blank" rel="noopener noreferrer" className="absolute top-4 right-6 text-base font-semibold text-blue-400 hover:text-blue-300 transition-colors">⚙️ Admin Panel</Link>
          <p className="text-xs text-gray-600">© 2025 EventVibe. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}