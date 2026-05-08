"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowTrendUp, faArrowTrendDown } from "@fortawesome/free-solid-svg-icons";

const MOCK_RATES = {
  "22k": { price: 14025, change: +15 },
  "24k": { price: 15300, change: +22 },
};

export default function GoldRateBanner() {
  const { "22k": r22, "24k": r24 } = MOCK_RATES;
  return (
    <div className="bg-[#1a1111] border-b border-anand-brown/10 py-3">
      <div className="luxury-container flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
           <div className="w-2 h-2 rounded-full bg-anand-gold animate-pulse" />
           <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-anand-gold/80">Live Mumbai Gold Rate</span>
        </div>
        
        <div className="flex items-center gap-6 md:gap-8">
           <div className="flex items-center gap-2 md:gap-3">
              <span className="text-[10px] uppercase text-anand-text/40 tracking-widest">22K/g</span>
              <span className="text-sm font-medium tracking-tight text-anand-text">₹{r22.price.toLocaleString("en-IN")}</span>
              <span className={`text-[10px] font-bold ${r22.change >= 0 ? "text-green-500" : "text-red-500"}`}>
                 {r22.change >= 0 ? "+" : ""}{r22.change}
              </span>
           </div>
           <div className="flex items-center gap-2 md:gap-3">
              <span className="text-[10px] uppercase text-anand-text/40 tracking-widest">24K/g</span>
              <span className="text-sm font-medium tracking-tight text-anand-text">₹{r24.price.toLocaleString("en-IN")}</span>
              <span className={`text-[10px] font-bold ${r24.change >= 0 ? "text-green-500" : "text-red-500"}`}>
                 {r24.change >= 0 ? "+" : ""}{r24.change}
              </span>
           </div>
        </div>

        <div className="hidden md:block text-[9px] uppercase tracking-widest text-anand-text/30">
           Updated 7:45 PM · MCX
        </div>
      </div>
    </div>
  );
}
