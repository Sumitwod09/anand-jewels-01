"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome, faShapes, faBagShopping, faUser, faCommentDots } from "@fortawesome/free-solid-svg-icons";

const items = [
  { href: "/",             label: "Home",        icon: faHome },
  { href: "/gold",         label: "Vault",       icon: faShapes },
  { href: "/cart",         label: "Cart",        icon: faBagShopping },
  { href: "/custom-order", label: "Custom",      icon: faCommentDots },
  { href: "/auth",         label: "Account",     icon: faUser },
];

export default function BottomNav() {
  const path = usePathname();
  const hide = path.startsWith("/admin") || path.startsWith("/pos");
  if (hide) return null;

  return (
    <nav className="thumb-zone-nav" aria-label="Mobile navigation">
      <div className="flex items-center justify-around py-3 px-2">
        {items.map(({ href, label, icon }) => {
          const isActive = path === href;
          return (
            <Link 
              key={href} 
              href={href} 
              className={`flex flex-col items-center gap-1 transition-all duration-300 ${isActive ? "text-anand-gold scale-110" : "text-anand-text/40 hover:text-anand-text/70"}`}
              aria-label={label}
            >
              <FontAwesomeIcon icon={icon} className="text-xl" />
              <span className="text-[9px] uppercase tracking-widest font-medium">{label}</span>
              {isActive && <div className="w-1 h-1 bg-anand-gold rounded-full mt-0.5 shadow-[0_0_8px_rgba(211,152,88,0.6)]" />}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
