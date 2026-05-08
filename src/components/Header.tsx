"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark, faMagnifyingGlass, faUser, faHeart, faBagShopping } from "@fortawesome/free-solid-svg-icons";

const navLinks = [
  { label: "Gold",         href: "/gold" },
  { label: "Silver",       href: "/silver" },
  { label: "Bridal",       href: "/bridal" },
  { label: "Daily Wear",   href: "/daily-wear" },
  { label: "Custom Order", href: "/custom-order" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const hide = path.startsWith("/admin") || path.startsWith("/pos");
  if (hide) return null;

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-anand-brown text-anand-text py-2 text-[10px] md:text-xs text-center tracking-widest uppercase font-medium">
        ✦ Free shipping above ₹5,000 | BIS Hallmarked | Bespoke Gold Artistry ✦
      </div>

      <header className={`sticky top-0 z-[100] transition-all duration-300 ${scrolled ? "glass-nav shadow-luxury py-2" : "bg-anand-bg py-4"}`}>
        <div className="luxury-container flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="transition-transform hover:scale-105" aria-label="Anand Jewels Home">
            <Image src="/logo.svg" alt="Anand Jewels" width={180} height={54} className="h-10 md:h-14 w-auto" priority />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-1" aria-label="Desktop Navigation">
            {navLinks.map((l) => (
              <Link 
                key={l.href} 
                href={l.href}
                className={`px-4 py-2 text-sm uppercase tracking-widest hover:text-anand-gold transition-colors ${path === l.href ? "nav-item-active text-anand-gold" : "text-anand-text/70"}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-4">
             <div className="hidden md:flex items-center gap-4 text-anand-text/80">
                <Link href="/search" className="hover:text-anand-gold transition-colors" aria-label="Search"><FontAwesomeIcon icon={faMagnifyingGlass} /></Link>
                <Link href="/wishlist" className="hover:text-anand-gold transition-colors" aria-label="Wishlist"><FontAwesomeIcon icon={faHeart} /></Link>
                <Link href="/cart" className="hover:text-anand-gold transition-colors relative" aria-label="Shopping Cart">
                  <FontAwesomeIcon icon={faBagShopping} />
                  <span className="absolute -top-2 -right-2 bg-anand-brown text-anand-text text-[8px] w-4 h-4 rounded-full flex items-center justify-center border border-anand-bg">0</span>
                </Link>
                <Link href="/auth" className="hover:text-anand-gold transition-colors" aria-label="Account"><FontAwesomeIcon icon={faUser} /></Link>
             </div>

             {/* Mobile Hamburger - Hidden on large, shown on mobile */}
             <button 
               className="lg:hidden text-anand-text p-2"
               onClick={() => setMenuOpen(true)}
               aria-label="Open Mobile Menu"
             >
               <FontAwesomeIcon icon={faBars} size="lg" />
             </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer overlay */}
      <div 
        className={`fixed inset-0 z-[200] transition-all duration-500 ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
        <nav className={`absolute top-0 right-0 h-full w-[80%] max-w-sm bg-anand-bg p-8 transition-transform duration-500 transform ${menuOpen ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex items-center justify-between mb-12">
             <Image src="/logo.svg" alt="Anand Jewels" width={140} height={42} className="h-8 w-auto" />
             <button onClick={() => setMenuOpen(false)} className="text-anand-text p-2" aria-label="Close Mobile Menu">
               <FontAwesomeIcon icon={faXmark} size="lg" />
             </button>
          </div>
          <div className="flex flex-col gap-6">
            {navLinks.map((l) => (
              <Link 
                key={l.href} 
                href={l.href} 
                onClick={() => setMenuOpen(false)}
                className="text-xl uppercase tracking-widest text-anand-text/90 hover:text-anand-gold transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="mt-auto pt-12 border-t border-anand-brown/20 text-center">
            <p className="text-anand-text/40 text-[10px] uppercase tracking-[0.2em] mb-3">Customer Care</p>
            <a href="tel:+917021384681" className="text-anand-gold font-belleza text-2xl tracking-wider hover:opacity-80 transition-opacity">+91 70213 84681</a>
          </div>
        </nav>
      </div>
    </>
  );
}
