"use client";
import Image from "next/image";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass, faBarcode, faXmark, faPlus, faMinus, faPrint, faWifi, faShapes } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { FEATURED_PRODUCTS, formatPrice } from "@/lib/data";

const CATEGORIES = ["All", "Gold Rings", "Necklaces", "Earrings", "Bangles"];

interface CartItem { id: string; name: string; price: number; qty: number; purity: string; weight: number; }

export default function POSPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [search, setSearch] = useState("");
  const [discount, setDiscount] = useState(0);
  const isOffline = false;

  const filtered = FEATURED_PRODUCTS.filter((p) =>
    (activeCategory === "All" || p.category === activeCategory) &&
    (search === "" || p.name.toLowerCase().includes(search.toLowerCase()) || p.purity.toLowerCase().includes(search.toLowerCase()))
  );

  const addToCart = (p: typeof FEATURED_PRODUCTS[0]) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === p.id);
      if (existing) return prev.map((i) => i.id === p.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { id: p.id, name: p.name, price: p.retailPrice, qty: 1, purity: p.purity, weight: p.weightGm }];
    });
  };

  const removeItem = (id: string) => setCart((prev) => prev.filter((i) => i.id !== id));
  const updateQty = (id: string, delta: number) => {
    setCart((prev) => prev.map((i) => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i).filter((i) => i.qty > 0));
  };

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const gst = Math.round(subtotal * 0.03);
  const discountAmt = Math.round(subtotal * discount / 100);
  const total = subtotal + gst - discountAmt;

  return (
    <div className="flex flex-col h-screen bg-[#0f0808] text-white overflow-hidden">
      {/* Header */}
      <header className="h-16 border-b border-white/5 px-6 flex items-center justify-between flex-shrink-0 bg-[#0a0606]">
        <div className="flex items-center gap-6">
          <Image src="/logo.svg" alt="Anand Jewels" width={110} height={30} className="h-6 w-auto" />
          <div className="h-4 w-[1px] bg-white/10" />
          <h1 className="text-xs uppercase tracking-[0.3em] font-bold text-white/40">Point of Sale</h1>
        </div>
        <div className="flex items-center gap-8">
           <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${isOffline ? "bg-red-500" : "bg-green-500"} animate-pulse`} />
              <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">{isOffline ? "Offline" : "System Live"}</span>
           </div>
           <div className="w-8 h-8 rounded-full bg-anand-brown flex items-center justify-center text-[10px] font-bold uppercase">AJ</div>
        </div>
      </header>

      {/* Main Grid */}
      <div className="flex flex-1 overflow-hidden">
        {/* Product Grid */}
        <div className="flex-1 flex flex-col p-6 overflow-hidden">
           {/* Search & Meta */}
           <div className="flex gap-4 mb-6">
              <div className="relative flex-1">
                 <FontAwesomeIcon icon={faMagnifyingGlass} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
                 <input 
                   type="text" 
                   placeholder="Search products or scan barcode..." 
                   className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-anand-gold transition-colors text-white"
                   value={search}
                   onChange={(e) => setSearch(e.target.value)}
                 />
                 <FontAwesomeIcon icon={faBarcode} className="absolute right-4 top-1/2 -translate-y-1/2 text-anand-gold cursor-pointer" />
              </div>
           </div>

           {/* Live Rate Bar */}
           <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-anand-brown/40 to-anand-bg border border-anand-brown/20 flex justify-between items-center">
              <span className="text-[10px] uppercase tracking-widest text-anand-gold font-bold">Live Mumbai Rate</span>
              <div className="flex gap-8 text-xs font-medium">
                 <span><span className="opacity-40 uppercase mr-2 font-bold">22K</span> ₹14,025</span>
                 <span><span className="opacity-40 uppercase mr-2 font-bold">24K</span> ₹15,300</span>
              </div>
              <span className="text-[9px] opacity-20 uppercase tracking-widest">Updated 7:45 PM</span>
           </div>

           {/* Category Selection */}
           <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
              {CATEGORIES.map(c => (
                <button 
                  key={c} 
                  onClick={() => setActiveCategory(c)}
                  className={`px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all whitespace-nowrap ${activeCategory === c ? "bg-anand-gold text-anand-bg shadow-lg" : "bg-white/5 text-white/40 hover:bg-white/10"}`}
                >
                  {c}
                </button>
              ))}
           </div>

           {/* Grid */}
           <div className="flex-1 overflow-y-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 pr-2 scrollbar-hide">
              {filtered.map(p => (
                <button 
                  key={p.id} 
                  onClick={() => addToCart(p)}
                  className="p-4 rounded-2xl bg-[#1a1111] border border-white/5 hover:border-anand-gold/40 transition-all text-left space-y-3 group active:scale-95"
                >
                   <div className="relative aspect-square rounded-xl overflow-hidden mb-2">
                      <Image src={p.image} alt={p.name} fill className="object-cover transition-transform group-hover:scale-110" />
                   </div>
                   <div>
                      <h3 className="text-[11px] font-bold uppercase tracking-widest line-clamp-1">{p.name}</h3>
                      <p className="text-[10px] text-white/30 uppercase tracking-widest">{p.purity} · {p.weightGm}g</p>
                   </div>
                   <p className="text-sm font-bold text-anand-gold">{formatPrice(p.retailPrice)}</p>
                </button>
              ))}
           </div>
        </div>

        {/* Cart Sidebar */}
        <aside className="w-96 bg-[#0a0606] border-l border-white/5 flex flex-col shadow-2xl">
           <div className="p-6 border-b border-white/5 flex justify-between items-center">
              <h2 className="text-[10px] uppercase tracking-widest font-bold text-white/40">Current Transaction</h2>
              {cart.length > 0 && <button onClick={() => setCart([])} className="text-[9px] uppercase tracking-widest text-red-400/60 hover:text-red-400 font-bold">Void Sale</button>}
           </div>

           <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-hide">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center opacity-10 space-y-4">
                   <FontAwesomeIcon icon={faShapes} size="3x" />
                   <p className="text-[10px] uppercase tracking-[0.3em] font-bold">Awaiting Items</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="p-4 rounded-2xl bg-white/5 border border-white/5 flex justify-between items-center group">
                     <div className="space-y-1">
                        <h4 className="text-[11px] font-bold uppercase tracking-wider">{item.name}</h4>
                        <p className="text-[9px] text-white/30 uppercase tracking-widest">{item.purity} · {item.weight}g</p>
                        <div className="flex items-center gap-3 pt-1">
                           <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center hover:bg-anand-gold hover:text-anand-bg transition-colors"><FontAwesomeIcon icon={faMinus} className="text-[10px]" /></button>
                           <span className="text-xs font-bold w-4 text-center">{item.qty}</span>
                           <button onClick={() => updateQty(item.id, 1)} className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center hover:bg-anand-gold hover:text-anand-bg transition-colors"><FontAwesomeIcon icon={faPlus} className="text-[10px]" /></button>
                        </div>
                     </div>
                     <div className="text-right">
                        <p className="text-sm font-bold text-anand-gold">{formatPrice(item.price * item.qty)}</p>
                        <button onClick={() => removeItem(item.id)} className="text-white/10 hover:text-red-400 transition-colors mt-2 p-2"><FontAwesomeIcon icon={faXmark} /></button>
                     </div>
                  </div>
                ))
              )}
           </div>

           {cart.length > 0 && (
             <div className="p-6 bg-[#0f0808] border-t border-white/10 space-y-6">
                <div className="space-y-3">
                   <div className="flex justify-between text-[10px] uppercase tracking-widest text-white/30">
                      <span>Subtotal</span>
                      <span className="text-white font-medium">{formatPrice(subtotal)}</span>
                   </div>
                   <div className="flex justify-between text-[10px] uppercase tracking-widest text-white/30">
                      <span>GST (3%)</span>
                      <span className="text-white font-medium">{formatPrice(gst)}</span>
                   </div>
                   <div className="pt-3 border-t border-white/5 flex justify-between items-center">
                      <span className="text-[10px] uppercase tracking-widest font-bold text-anand-gold">Total Amount</span>
                      <span className="text-2xl font-bold">{formatPrice(total)}</span>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                   <button className="col-span-2 py-4 bg-anand-gold text-anand-bg font-bold uppercase tracking-widest text-xs rounded-xl shadow-xl hover:bg-white transition-all active:scale-95">Proceed to Pay</button>
                   <button className="flex items-center justify-center gap-2 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] uppercase tracking-widest font-bold hover:bg-white/10"><FontAwesomeIcon icon={faPrint} /> Print</button>
                   <button className="flex items-center justify-center gap-2 py-3 bg-green-500/10 border border-green-500/20 rounded-xl text-[10px] uppercase tracking-widest font-bold text-green-500 hover:bg-green-500/20"><FontAwesomeIcon icon={faWhatsapp} /> Receipt</button>
                </div>
             </div>
           )}
        </aside>
      </div>
    </div>
  );
}
