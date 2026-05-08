import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faWandMagicSparkles, faShieldHalved, faHammer, faGem, faRotate } from "@fortawesome/free-solid-svg-icons";
import ProductCard from "@/components/ProductCard";
import GoldRateBanner from "@/components/GoldRateBanner";
import { FEATURED_PRODUCTS, CATEGORIES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Anand Jewels — Custom Gold Jewellery & Bespoke Bridal Sets Mumbai",
  description: "Experience the ultimate in minimalist dark luxury. Anand Jewels offers custom handmade gold jewellery and bespoke bridal heirlooms from master artisans in Mumbai.",
};

const TESTIMONIALS = [
  { name: "Priya Sharma", rating: 5, text: "The custom bridal set was beyond my expectations. The craftsmanship is truly world-class.", location: "Bandra, Mumbai" },
  { name: "Ramesh Patel", rating: 5, text: "Best custom gold shop in Mumbai. Authentic 22K gold with BIS Hallmarking.", location: "Pune" },
  { name: "Anita Desai", rating: 5, text: "Minimalist, elegant, and perfect for daily wear. Anand Jewels is my go-to brand.", location: "Juhu, Mumbai" },
];

export default function HomePage() {
  return (
    <div className="bg-anand-bg min-h-screen">
      <GoldRateBanner />

      {/* Hero Section: Luxury Grid (Inspired by Reference) */}
      <section className="relative pt-12 pb-24 overflow-hidden">
        <div className="luxury-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Storytelling Side */}
            <div className="lg:col-span-5 space-y-8 animate-slide-up">
              <div className="inline-flex items-center gap-3 text-anand-gold/80 text-[10px] uppercase tracking-[0.3em] font-bold">
                <div className="w-8 h-[1px] bg-anand-gold/40" />
                <span>Mumbai Artisan Heritage</span>
              </div>
              <h1 className="leading-[1.1] text-anand-text font-belleza">
                Exquisite <br />
                <span className="text-anand-gold font-light italic">Bespoke</span> <br />
                Gold Artistry
              </h1>
              <p className="text-anand-text/60 max-w-sm leading-relaxed">
                A testament to pure 22K gold and master craftsmanship. From minimalist daily essentials to bespoke bridal heirlooms.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link href="/gold" className="btn-anand btn-anand-primary">Explore Vault</Link>
                <Link href="/custom-order" className="btn-anand btn-anand-outline">Bespoke Request</Link>
              </div>
            </div>

            {/* Visual Side: Visual Storytelling */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-4 h-[500px] md:h-[700px]">
               <div className="relative rounded-2xl overflow-hidden shadow-2xl animate-fade-in delay-100 group">
                  <Image 
                    src="https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=1000&q=80" 
                    alt="Custom Gold Art" 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-110" 
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-anand-bg/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6">
                     <p className="text-[10px] uppercase tracking-widest text-anand-gold mb-1 font-bold">Hand-Forged</p>
                     <p className="font-belleza text-xl">The Heritage Set</p>
                  </div>
               </div>
               <div className="grid grid-rows-2 gap-4">
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl animate-fade-in delay-300 group">
                     <Image 
                       src="https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=700&q=85" 
                       alt="Artisan at work" 
                       fill 
                       className="object-cover transition-transform duration-700 group-hover:scale-110"
                     />
                     <div className="absolute inset-0 bg-black/20" />
                  </div>
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl animate-fade-in delay-500 group">
                     <Image 
                       src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=700&q=85" 
                       alt="Gold detail" 
                       fill 
                       className="object-cover transition-transform duration-700 group-hover:scale-110"
                     />
                     <div className="absolute inset-0 bg-anand-brown/10" />
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collections: Luxury Grid Scroll */}
      <section className="py-24 bg-[#1a1111]">
        <div className="luxury-container">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="space-y-4">
              <p className="text-anand-gold text-[10px] uppercase tracking-[0.3em] font-bold">Curation</p>
              <h2 className="text-5xl font-belleza">The Collections</h2>
            </div>
            <Link href="/gold" className="text-anand-gold text-xs uppercase tracking-widest border-b border-anand-gold/30 pb-1 hover:border-anand-gold transition-colors">View All Works</Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {CATEGORIES.map((cat) => (
              <Link key={cat.name} href={`/${cat.slug}`} className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-anand-bg/50">
                <Image 
                  src={cat.image} 
                  alt={cat.name} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-anand-bg/90 via-anand-bg/20 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 text-center translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-xl mb-1 font-belleza">{cat.name}</h3>
                  <p className="text-[9px] uppercase tracking-widest text-anand-gold opacity-0 group-hover:opacity-100 transition-opacity">{cat.count} Designs</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured: Blog-Style Product View */}
      <section className="py-32 bg-anand-bg">
        <div className="luxury-container">
          <div className="text-center mb-24 space-y-6">
            <p className="text-anand-gold text-[10px] uppercase tracking-[0.3em] font-bold">Trending Selection</p>
            <h2 className="text-6xl font-belleza">Handpicked Favourites</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-20 gap-x-12">
            {FEATURED_PRODUCTS.slice(0, 6).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* The Promise: Luxury Trust Cards */}
      <section className="py-32 bg-[#0f0808]">
        <div className="luxury-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1 space-y-8">
               <h2 className="text-5xl leading-tight font-belleza">The Anand <br /><span className="text-anand-gold italic font-light">Promise</span></h2>
               <p className="text-anand-text/50 leading-relaxed">Every piece meets the highest standards of sustainability, purity, and craftsmanship.</p>
               <div className="pt-8">
                  <Link href="/custom-order" className="btn-anand btn-anand-outline">Learn About Purity</Link>
               </div>
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
               {[
                 { icon: faShieldHalved, title: "BIS Hallmarked", desc: "100% guarantee of purity for all gold articles." },
                 { icon: faHammer, title: "Mumbai Artisan", desc: "Supporting local heritage craftsmanship." },
                 { icon: faGem, title: "Minimalist Daily", desc: "Designed for effortless daily elegance." },
                 { icon: faRotate, title: "Lifetime Exchange", desc: "Exchange at today's live MCX rates." }
               ].map((item, idx) => (
                 <div key={idx} className="p-8 rounded-3xl bg-anand-bg border border-anand-brown/10 hover:border-anand-gold/30 transition-colors group">
                    <FontAwesomeIcon icon={item.icon} className="text-3xl text-anand-gold mb-6 group-hover:scale-110 transition-transform" />
                    <h3 className="text-xl mb-4 uppercase tracking-widest font-belleza">{item.title}</h3>
                    <p className="text-sm text-anand-text/40 leading-relaxed">{item.desc}</p>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bespoke CTA */}
      <section className="py-32 bg-anand-bg">
        <div className="luxury-container">
           <div className="relative rounded-[3rem] overflow-hidden bg-anand-brown p-12 md:p-24 text-center space-y-8">
              <div className="absolute inset-0 opacity-20">
                 <Image src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200&q=80" alt="Gold Texture" fill className="object-cover" />
              </div>
              <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                 <p className="text-anand-text text-xs uppercase tracking-[0.4em] font-bold">Bridal Specialists</p>
                 <h2 className="text-4xl md:text-7xl text-anand-text leading-tight font-light font-belleza italic">Your Vision, <br /> Our Artistry</h2>
                 <p className="text-anand-text/80 leading-relaxed">Join 500+ satisfied customers who brought their bespoke bridal dreams to life with us.</p>
                 <div className="pt-8 flex flex-wrap justify-center gap-6">
                    <Link href="/custom-order" className="btn-anand bg-anand-text text-anand-bg hover:bg-anand-gold transition-all">Start Custom Order</Link>
                    <a href="https://wa.me/917021384681" className="btn-anand border border-anand-text/30 text-anand-text hover:bg-white/10 transition-all">WhatsApp Concierge</a>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-[#0a0606] mb-12 md:mb-0">
        <div className="luxury-container">
           <div className="text-center mb-24">
              <h2 className="text-4xl font-belleza">Client Stories</h2>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {TESTIMONIALS.map((t, idx) => (
                <div key={idx} className="space-y-6">
                   <div className="flex gap-1 text-anand-gold/40">
                      {[...Array(5)].map((_, i) => <FontAwesomeIcon key={i} icon={faStar} size="xs" />)}
                   </div>
                   <p className="text-anand-text/70 italic text-lg leading-relaxed">&quot;{t.text}&quot;</p>
                   <div>
                      <p className="font-belleza text-lg text-anand-text tracking-wide">{t.name}</p>
                      <p className="text-[10px] uppercase tracking-widest text-anand-gold/60 font-bold">{t.location}</p>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </section>
    </div>
  );
}
