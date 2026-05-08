"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowTrendUp, faArrowTrendDown, faTriangleExclamation, faBolt, faHand, faSackDollar, faBox, faCoins, faBell } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

const STATS = [
  { label: "Today's Revenue",   value: "₹1,24,500", change: "+18%", up: true,  icon: faSackDollar, color: "text-amber-400" },
  { label: "Orders Today",      value: "23",         change: "+5",   up: true,  icon: faBox,        color: "text-anand-gold" },
  { label: "Gold Rate (22K/g)", value: "₹14,025",     change: "+₹15", up: true,  icon: faCoins,      color: "text-yellow-400" },
  { label: "Low Stock Items",   value: "4",          change: "⚠️ Urgent", up: false, icon: faTriangleExclamation, color: "text-red-500" },
];

const RECENT_ORDERS = [
  { id: "#AJ-2201", customer: "Priya Sharma",  amount: "₹85,000", status: "processing", time: "10 min ago" },
  { id: "#AJ-2200", customer: "Ramesh Patel",  amount: "₹2,40,000", status: "shipped",  time: "1 hr ago" },
  { id: "#AJ-2199", customer: "Anita Desai",   amount: "₹32,500", status: "pending",   time: "2 hrs ago" },
  { id: "#AJ-2198", customer: "Sunita Kumar",  amount: "₹18,000", status: "completed", time: "4 hrs ago" },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-belleza text-white flex items-center gap-3">
            Good morning, Anand <FontAwesomeIcon icon={faHand} className="text-amber-400 text-2xl" />
          </h1>
          <p className="text-white/40 text-sm mt-1">Operational overview for Anand Jewels.</p>
        </div>
        <button className="px-6 py-3 bg-anand-brown text-anand-text rounded-xl font-bold text-xs uppercase tracking-widest shadow-xl hover:bg-anand-gold hover:text-anand-bg transition-all">
          <FontAwesomeIcon icon={faBolt} className="mr-2" /> Send Push Notification
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {STATS.map((s) => (
          <div key={s.label} className="p-8 rounded-3xl bg-[#1a1111] border border-white/5 space-y-4 shadow-xl">
            <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-xl ${s.color}`}>
              <FontAwesomeIcon icon={s.icon} />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-1">{s.label}</p>
              <h3 className="text-2xl font-bold text-white">{s.value}</h3>
            </div>
            <div className={`text-[10px] font-bold ${s.up ? "text-green-500" : "text-red-500"} flex items-center gap-1`}>
               <FontAwesomeIcon icon={s.up ? faArrowTrendUp : faArrowTrendDown} />
               {s.change} vs yesterday
            </div>
          </div>
        ))}
      </div>

      {/* Tables Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Recent Orders */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-belleza text-xl uppercase tracking-widest">Recent Orders</h2>
            <Link href="/admin/orders" className="text-[10px] uppercase tracking-widest text-anand-gold border-b border-anand-gold/20 pb-0.5 hover:border-anand-gold transition-all font-bold">View All</Link>
          </div>
          <div className="rounded-3xl bg-[#1a1111] border border-white/5 overflow-hidden shadow-xl">
             <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead className="bg-white/5 text-[10px] uppercase tracking-widest text-white/30">
                     <tr>
                        <th className="px-8 py-4">Order</th>
                        <th className="px-8 py-4">Customer</th>
                        <th className="px-8 py-4">Amount</th>
                        <th className="px-8 py-4">Status</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                     {RECENT_ORDERS.map(o => (
                       <tr key={o.id} className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-8 py-6 font-bold text-white/80">{o.id}</td>
                          <td className="px-8 py-6">
                             <div className="text-sm font-medium text-white">{o.customer}</div>
                             <div className="text-[10px] text-white/20 uppercase tracking-widest font-bold">{o.time}</div>
                          </td>
                          <td className="px-8 py-6 font-bold text-anand-gold">{o.amount}</td>
                          <td className="px-8 py-6">
                             <span className={`px-3 py-1 rounded-full text-[9px] uppercase tracking-widest font-bold ${o.status === "processing" ? "bg-blue-500/10 text-blue-400" : o.status === "shipped" ? "bg-amber-500/10 text-amber-400" : o.status === "pending" ? "bg-red-500/10 text-red-400" : "bg-green-500/10 text-green-400"}`}>
                                {o.status}
                             </span>
                          </td>
                       </tr>
                     ))}
                  </tbody>
               </table>
             </div>
          </div>
        </div>

        {/* Inventory Alert */}
        <div className="space-y-6">
           <h2 className="font-belleza text-xl uppercase tracking-widest text-red-400/80">Inventory Alert</h2>
           <div className="space-y-4">
              {[
                { name: "Heritage Kadha Bangle", sku: "GR-1042", stock: 1 },
                { name: "Kundan Bridal Set", sku: "GN-0334", stock: 1 },
                { name: "Temple Jhumka Earrings", sku: "GE-0778", stock: 2 },
              ].map(item => (
                <div key={item.sku} className="p-6 rounded-2xl bg-red-500/5 border border-red-500/10 flex justify-between items-center group hover:bg-red-500/10 transition-all">
                   <div className="max-w-[70%]">
                      <h4 className="text-sm font-bold text-white/80 line-clamp-1">{item.name}</h4>
                      <p className="text-[10px] text-white/20 uppercase tracking-widest font-bold">{item.sku}</p>
                   </div>
                   <div className="text-right">
                      <span className="px-3 py-1 bg-red-500/20 text-red-400 text-[10px] uppercase tracking-widest font-bold rounded-lg border border-red-500/20 whitespace-nowrap">
                         {item.stock} left
                      </span>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}
