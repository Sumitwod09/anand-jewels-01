"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { faInstagram, faFacebook, faXTwitter } from "@fortawesome/free-brands-svg-icons";

const footerLinks = {
  shop: [
    { label: "Bespoke Gold",   href: "/gold" },
    { label: "Bridal Vault",   href: "/bridal" },
    { label: "Daily Essentials", href: "/daily-wear" },
    { label: "Custom Rings",   href: "/custom-order" },
    { label: "Heritage Sets",  href: "/gold" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Shipping Policy", href: "/shipping" },
    { label: "Lifetime Exchange", href: "/terms" },
  ],
};

export default function Footer() {
  const path = usePathname();
  const hide = path.startsWith("/admin") || path.startsWith("/pos");
  if (hide) return null;

  return (
    <footer className="bg-anand-bg text-anand-text border-t border-anand-brown/10 pt-20 pb-24 md:pb-12">
      <div className="luxury-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link href="/" className="block">
              <Image src="/logo.svg" alt="Anand Jewels" width={180} height={54} className="h-12 w-auto" />
            </Link>
            <p className="text-sm leading-relaxed text-anand-text/60 max-w-xs">
              Bespoke gold artistry from the heart of Mumbai. We specialize in custom bridal sets and minimalist daily wear, all BIS hallmarked for absolute purity.
            </p>
            <div className="flex gap-6 text-anand-gold">
              <a href="#" className="hover:scale-110 transition-transform" aria-label="Instagram"><FontAwesomeIcon icon={faInstagram} size="lg" /></a>
              <a href="#" className="hover:scale-110 transition-transform" aria-label="Facebook"><FontAwesomeIcon icon={faFacebook} size="lg" /></a>
              <a href="#" className="hover:scale-110 transition-transform" aria-label="Twitter"><FontAwesomeIcon icon={faXTwitter} size="lg" /></a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-belleza text-lg uppercase tracking-widest mb-6">Explore</h3>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-anand-text/50 hover:text-anand-gold transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-belleza text-lg uppercase tracking-widest mb-6">Concierge</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-anand-text/50 hover:text-anand-gold transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h3 className="font-belleza text-lg uppercase tracking-widest mb-6">Connect</h3>
            <div className="space-y-4 text-sm text-anand-text/60">
              <div className="flex gap-3">
                <FontAwesomeIcon icon={faLocationDot} className="text-anand-gold mt-1" />
                <p>Artisan Workshop, Mumbai,<br />Maharashtra, India</p>
              </div>
              <div className="flex gap-3">
                <FontAwesomeIcon icon={faPhone} className="text-anand-gold" />
                <a href="tel:+917021384681" className="hover:text-anand-gold transition-colors">+91 70213 84681</a>
              </div>
              <div className="flex gap-3">
                <FontAwesomeIcon icon={faEnvelope} className="text-anand-gold" />
                <a href="mailto:contact@anandjewels.com" className="hover:text-anand-gold transition-colors">contact@anandjewels.com</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-anand-brown/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-anand-text/30">
          <p>© {new Date().getFullYear()} Anand Jewels. All rights reserved.</p>
          <div className="flex gap-8">
            <span>BIS Hallmarked Gold</span>
            <span>Sustainable Artisan Craft</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
