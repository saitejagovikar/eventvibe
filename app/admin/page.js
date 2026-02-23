import Link from 'next/link';

export const metadata = {
    title: 'Admin Dashboard | EventVibe',
    description: 'EventVibe admin panel — manage events, bookings, and revenue.',
};

export default function Admin() {
    const bookings = [
        { id: "#RB-1045", name: "Rahul Sharma", email: "rahul@example.com", event: "Rang Barse 2025", tickets: 2, type: "VIP", amount: "₹1,998", status: "Confirmed" },
        { id: "#BD-2099", name: "Priya Reddy", email: "priya@example.com", event: "Bass Drop Night", tickets: 1, type: "General", amount: "₹799", status: "Confirmed" },
        { id: "#NG-3012", name: "Arjun Mehta", email: "arjun@example.com", event: "Neon Glow Party", tickets: 3, type: "General", amount: "₹2,997", status: "Pending" },
        { id: "#RB-1046", name: "Sneha Patel", email: "sneha@example.com", event: "Rang Barse 2025", tickets: 1, type: "VIP", amount: "₹999", status: "Confirmed" },
        { id: "#BD-2100", name: "Kiran Kumar", email: "kiran@example.com", event: "Bass Drop Night", tickets: 2, type: "General", amount: "₹1,598", status: "Cancelled" },
    ]

    return (
        <main className="min-h-screen bg-slate-50 text-slate-900 pb-20 font-sans">
            {/* Top Navigation */}
            <nav className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-200 z-50 px-8 py-4 mb-8">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <div className="flex items-center gap-8">
                        <h1 className="text-xl font-black text-blue-600 tracking-tight flex items-center gap-2">
                            <span className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white italic text-lg shadow-lg shadow-orange-200">V</span>
                            <span>EventVibe <span className="text-slate-400 font-medium">Admin</span></span>
                        </h1>
                    </div>

                    <div className="flex items-center gap-6">
                        <Link href="/" className="text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors">
                            View Site
                        </Link>
                        <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
                            <div className="text-right hidden sm:block">
                                <p className="text-xs font-bold text-slate-900">Admin User</p>
                                <p className="text-[10px] text-slate-500 uppercase tracking-tighter">Super Admin</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-blue-50 border-2 border-blue-100 flex items-center justify-center font-bold text-blue-600">
                                AU
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-6">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Executive Dashboard</h2>
                        <p className="text-slate-500 font-medium">Monitoring festival performance and revenue.</p>
                    </div>
                    <button className="bg-orange-500 text-white font-bold px-6 py-3 rounded-xl hover:bg-orange-600 shadow-lg shadow-orange-200 transition-all hover:-translate-y-0.5 flex items-center gap-2">
                        <span className="text-xl">+</span> Create New Event
                    </button>
                </div>

                {/* Modern Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {[
                        { label: "Total Bookings", val: "124", change: "+12%", color: "blue" },
                        { label: "Gross Revenue", val: "₹87,450", change: "+₹12.4k", color: "orange" },
                        { label: "Active Events", val: "3", change: "2 Upcoming", color: "blue" },
                        { label: "Tickets Sold", val: "316", change: "+28 today", color: "blue" },
                    ].map((stat, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <p className="text-slate-400 text-xs font-bold mb-1 uppercase tracking-widest">{stat.label}</p>
                            <p className={`text-3xl font-black mb-3 ${stat.color === 'orange' ? 'text-orange-500' : 'text-blue-600'}`}>{stat.val}</p>
                            <div className="flex items-center gap-2">
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${stat.color === 'orange' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'}`}>
                                    {stat.change}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Events Section */}
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                        <span className="w-2 h-6 bg-blue-600 rounded-full"></span> Live Performance
                    </h3>
                    <button className="text-sm font-bold text-blue-600 hover:underline">Manage All Events</button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
                    {/* Live Event Card */}
                    {[
                        { name: "Rang Barse 2025", date: "March 14", loc: "Hitex, HYD", sold: 140, total: 200, status: "Live", perc: "70%" },
                        { name: "Bass Drop Night", date: "March 22", loc: "Prism Club, HYD", sold: 90, total: 200, status: "Live", perc: "45%" }
                    ].map((ev, i) => (
                        <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold">E{i + 1}</div>
                                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ring-1 ring-green-200">
                                        ● {ev.status}
                                    </span>
                                </div>
                                <h4 className="text-lg font-bold text-slate-900 mb-1">{ev.name}</h4>
                                <p className="text-slate-500 text-xs mb-6 font-semibold uppercase">{ev.date} • {ev.loc}</p>

                                <div className="space-y-2 pt-4 border-t border-slate-100">
                                    <div className="flex justify-between text-xs font-bold">
                                        <span className="text-slate-400 uppercase">Sales Capacity</span>
                                        <span className="text-blue-600">{ev.perc}</span>
                                    </div>
                                    <div className="h-2 bg-slate-100 w-full rounded-full overflow-hidden">
                                        <div className="h-full bg-blue-600 rounded-full" style={{ width: ev.perc }}></div>
                                    </div>
                                    <p className="text-[10px] text-slate-400 font-bold text-right">{ev.sold} / {ev.total} Tickets</p>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Draft Card */}
                    <div className="bg-slate-100/50 p-6 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-center group cursor-pointer hover:border-blue-300 transition-colors">
                        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-slate-400 text-2xl font-light mb-2 shadow-sm">+</div>
                        <h4 className="font-bold text-slate-500">Draft New Event</h4>
                        <p className="text-xs text-slate-400">Schedule your next big party</p>
                    </div>
                </div>

                {/* Modern Table Section */}
                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="flex flex-col md:flex-row justify-between items-center p-6 bg-white border-b border-slate-100">
                        <h3 className="text-xl font-bold text-slate-900 mb-4 md:mb-0">Recent Transactions</h3>
                        <div className="flex gap-3 w-full md:w-auto">
                            <input
                                type="text"
                                placeholder="Search customers..."
                                className="bg-slate-50 border-none ring-1 ring-slate-200 rounded-xl py-2 px-4 text-sm w-full md:w-64 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                            />
                            <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-xl text-sm font-bold hover:bg-slate-50 transition-colors">
                                Export
                            </button>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-slate-50/50">
                                    <th className="p-4 font-bold text-slate-400 text-[10px] uppercase tracking-widest">Reference</th>
                                    <th className="p-4 font-bold text-slate-400 text-[10px] uppercase tracking-widest">Customer</th>
                                    <th className="p-4 font-bold text-slate-400 text-[10px] uppercase tracking-widest">Event</th>
                                    <th className="p-4 font-bold text-slate-400 text-[10px] uppercase tracking-widest">Qty</th>
                                    <th className="p-4 font-bold text-slate-400 text-[10px] uppercase tracking-widest">Amount</th>
                                    <th className="p-4 font-bold text-slate-400 text-[10px] uppercase tracking-widest">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {bookings.map((b, i) => (
                                    <tr key={i} className="hover:bg-blue-50/30 transition-colors group">
                                        <td className="p-4">
                                            <span className="font-mono text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded-md">{b.id}</span>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex flex-col">
                                                <span className="font-bold text-slate-900 text-sm">{b.name}</span>
                                                <span className="text-[10px] text-slate-400 font-medium">{b.email}</span>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-orange-400"></div>
                                                <span className="text-sm font-semibold text-slate-600">{b.event}</span>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span className="text-sm font-bold text-slate-700">{b.tickets} <span className="text-[10px] text-slate-400 ml-1">{b.type}</span></span>
                                        </td>
                                        <td className="p-4 font-black text-blue-600">{b.amount}</td>
                                        <td className="p-4">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${b.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                                                b.status === 'Pending' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'
                                                }`}>
                                                {b.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </main>
    )
}