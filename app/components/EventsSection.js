'use client';
import { useState } from 'react';
import EventCard from './EventCard';

export default function EventsSection({ events }) {
    const [showAll, setShowAll] = useState(false);

    return (
        <section id="events" className="py-20 px-4 md:px-8 bg-black">
            <div className="max-w-6xl mx-auto">
                {/* Header Row */}
                <div className="mb-10">
                    <h3 className="text-4xl md:text-5xl font-black mb-1">
                        Upcoming <span className="bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">Events</span>
                    </h3>
                    <p className="text-gray-400 text-sm mt-2">Grab your tickets before they sell out!</p>
                    {/* View All toggle — only shown on mobile */}
                    <div className="md:hidden flex justify-end mt-2">
                        <button
                            onClick={() => setShowAll(!showAll)}
                            className="text-sm font-bold text-orange-400 hover:text-orange-300 transition-colors"
                        >
                            {showAll ? 'Carousel' : 'View All'}
                        </button>
                    </div>
                </div>

                {/* Mobile View (< 768px) */}
                <div className="md:hidden">
                    {showAll ? (
                        /* 2-column grid */
                        <div className="grid grid-cols-2 gap-4">
                            {events.map((event) => (
                                <EventCard key={event.id} event={event} />
                            ))}
                        </div>
                    ) : (
                        /* Horizontal carousel — all cards */
                        <div className="flex overflow-x-auto gap-4 pb-6 snap-x hide-scrollbar -mx-4 px-4">
                            {events.map((event) => (
                                <div key={event.id} className="w-[80vw] snap-center shrink-0">
                                    <EventCard event={event} />
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Tablet & Desktop View (>= 768px) */}
                <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {events.map((event) => (
                        <EventCard key={event.id} event={event} />
                    ))}
                </div>
            </div>
        </section>
    );
}
