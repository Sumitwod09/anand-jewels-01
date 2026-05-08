"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGauge, faCartShopping, faBox, faChartSimple,
  faBell, faGear, faRightFromBracket, faBolt, faBars, faXmark
} from "@fortawesome/free-solid-svg-icons";

const NAV = [
  { href: "/admin",               label: "Dashboard",      icon: faGauge },
  { href: "/admin/orders",        label: "Orders",         icon: faCartShopping },
  { href: "/admin/products",      label: "Products",       icon: faBox },
  { href: "/admin/analytics",     label: "Analytics",      icon: faChartSimple },
  { href: "/admin/notifications", label: "Push Notifications", icon: faBell },
  { href: "/admin/settings",      label: "Settings",       icon: faGear },
];

function SidebarContent({ onNavClick }: { onNavClick?: () => void }) {
  const path = usePathname();
  return (
    <>
      <div className="p-8 border-b border-white/5 mb-6">
        <Image src="/logo.svg" alt="Anand Jewels Admin" width={140} height={38} className="h-8 w-auto mb-2" />
        <div className="text-[9px] uppercase tracking-[0.2em] text-white/30 font-bold">Admin Console</div>
      </div>

      <p className="px-8 text-[10px] uppercase tracking-widest text-white/20 mb-4 font-bold">Intelligence</p>
      <div className="space-y-1 px-4">
        {NAV.map(({ href, label, icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${path === href ? "bg-anand-brown text-anand-text shadow-xl" : "text-white/40 hover:text-white/70 hover:bg-white/5"}`}
            onClick={onNavClick}
          >
            <FontAwesomeIcon icon={icon} className="w-4" />
            <span className="text-sm font-medium">{label}</span>
          </Link>
        ))}
      </div>

      <p className="px-8 text-[10px] uppercase tracking-widest text-white/20 mt-8 mb-4 font-bold">Operations</p>
      <div className="px-4">
        <Link href="/pos" className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/40 hover:text-white/70 hover:bg-white/5 transition-all" onClick={onNavClick}>
          <FontAwesomeIcon icon={faBolt} className="w-4" />
          <span className="text-sm font-medium">Point of Sale</span>
        </Link>
      </div>

      <div className="mt-auto p-4 pt-8 border-t border-white/5">
        <button className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-red-400/60 hover:text-red-400 hover:bg-red-400/5 transition-all">
          <FontAwesomeIcon icon={faRightFromBracket} className="w-4" />
          <span className="text-sm font-medium">Sign Out</span>
        </button>
      </div>
    </>
  );
}

export default function AdminSidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 w-72 bg-[#0f0808] border-r border-white/5 hidden lg:flex flex-col overflow-y-auto z-[100]">
        <SidebarContent />
      </aside>

      {/* Mobile header bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[#0f0808] border-b border-white/5 flex items-center justify-between px-6 z-[100]">
        <Image src="/logo.svg" alt="Anand Jewels Admin" width={120} height={32} className="h-6 w-auto" />
        <button
          className="text-white/60 p-2"
          onClick={() => setMobileOpen(true)}
          aria-label="Open admin menu"
        >
          <FontAwesomeIcon icon={faBars} size="lg" />
        </button>
      </div>

      {/* Mobile sidebar overlay */}
      <div className={`fixed inset-0 z-[200] transition-all duration-500 lg:hidden ${mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
        <div className={`absolute top-0 left-0 h-full w-72 bg-[#0f0808] transition-transform duration-500 transform ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="absolute top-6 right-6 z-10">
             <button onClick={() => setMobileOpen(false)} className="text-white/40 p-2"><FontAwesomeIcon icon={faXmark} size="lg" /></button>
          </div>
          <div className="h-full flex flex-col">
            <SidebarContent onNavClick={() => setMobileOpen(false)} />
          </div>
        </div>
      </div>
    </>
  );
}
