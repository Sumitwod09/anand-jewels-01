import type { Metadata } from "next";
import { FEATURED_PRODUCTS } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight, faGem } from "@fortawesome/free-solid-svg-icons";

interface Props { params: Promise<{ category: string }> }

const CATEGORY_META: Record<string, { title: string; description: string }> = {
  gold:    { title: "Bespoke Gold Artistry", description: "Bespoke gold necklaces, artisan rings, and 22k handcrafted jewellery designs in Mumbai. BIS hallmarked artisan quality." },
  bridal:  { title: "Bespoke Bridal Sets", description: "Sustainable bridal jewellery featuring custom gold and heritage designs. BIS hallmarked for your special day." },
  "daily-wear": { title: "Minimalist Daily Essentials", description: "Dainty gold necklaces, minimalist earrings, and tarnish-free everyday essentials. Lightweight and elegant designs." },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const meta = CATEGORY_META[category] ?? { title: `${category.charAt(0).toUpperCase() + category.slice(1)} Collection`, description: `Explore the ${category} collection at Anand Jewels.` };
  return {
    title: `${meta.title} | Anand Jewels Mumbai`,
    description: `${meta.description} Bespoke gold artistry. BIS hallmarked. Premium quality.`,
  };
}

const FILTERS = ["All", "Necklaces", "Rings", "Earrings", "Bangles", "Bespoke"];

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const meta = CATEGORY_META[category] ?? { title: `${category.charAt(0).toUpperCase() + category.slice(1)} Collection`, description: "" };
  
  // Filter products by category
  let products = FEATURED_PRODUCTS;
  if (category === "gold") {
    products = FEATURED_PRODUCTS.filter(p => p.metalType === "Gold");
  } else if (category === "daily-wear") {
    products = FEATURED_PRODUCTS.filter(p => p.category === "Daily Wear");
  } else if (category === "bridal") {
    products = FEATURED_PRODUCTS.filter(p => p.category === "Necklaces" || p.badge?.includes("Bridal") || p.name.includes("Bridal"));
  }

  return (
    <div className="bg-anand-bg min-h-screen">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="py-4 border-b border-anand-brown/10 bg-[#1a1111]">
        <div className="luxury-container">
          <ol className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-anand-text/40">
            <li><Link href="/" className="hover:text-anand-gold transition-colors">Home</Link></li>
            <li><FontAwesomeIcon icon={faChevronRight} className="text-[8px]" /></li>
            <li className="text-anand-gold font-bold uppercase tracking-widest">{meta.title}</li>
          </ol>
        </div>
      </nav>

      <section className="py-16 md:py-24">
        <div className="luxury-container">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Sidebar Filters */}
            <aside className="hidden lg:block space-y-12">
               <div className="space-y-8 p-8 rounded-3xl bg-[#1a1111] border border-anand-brown/10">
                  <h3 className="font-belleza text-lg uppercase tracking-widest text-anand-text border-b border-anand-brown/10 pb-4">Refine</h3>
                  
                  <div className="space-y-4">
                    <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-anand-gold">Category</h4>
                    <div className="flex flex-col gap-3">
                      {FILTERS.map((f) => (
                        <label key={f} className="flex items-center gap-3 text-sm text-anand-text/60 cursor-pointer hover:text-anand-gold transition-colors">
                          <input type="checkbox" className="w-4 h-4 rounded border-anand-brown/40 bg-transparent text-anand-gold focus:ring-anand-gold" defaultChecked={f === "All"} />
                          {f}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-anand-gold">Purity</h4>
                    <div className="flex flex-col gap-3">
                      {["22K Gold", "18K Gold", "14K Gold"].map((k) => (
                        <label key={k} className="flex items-center gap-3 text-sm text-anand-text/60 cursor-pointer hover:text-anand-gold transition-colors">
                          <input type="checkbox" className="w-4 h-4 rounded border-anand-brown/40 bg-transparent text-anand-gold focus:ring-anand-gold" />
                          {k}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-anand-gold">Price Range</h4>
                    <input type="range" min={1000} max={500000} step={1000} className="w-full h-1 bg-anand-brown/20 rounded-lg appearance-none cursor-pointer accent-anand-gold" aria-label="Price Filter" />
                    <div className="flex justify-between text-[10px] text-anand-text/40 tracking-widest uppercase">
                      <span>₹1,000</span>
                      <span>₹5,00,000</span>
                    </div>
                  </div>
               </div>
            </aside>

            {/* Main Content */}
            <div className="lg:col-span-3">
               <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                  <div className="space-y-2">
                     <h1 className="text-4xl md:text-5xl font-belleza text-anand-text">{meta.title}</h1>
                     <p className="text-xs uppercase tracking-widest text-anand-gold/60">{products.length} Designs in Vault</p>
                  </div>
                  <div className="flex items-center gap-4">
                     <span className="text-[10px] uppercase tracking-widest text-anand-text/40">Sort By:</span>
                     <select className="bg-transparent border-b border-anand-brown/20 text-xs uppercase tracking-widest py-1 focus:outline-none focus:border-anand-gold text-anand-text">
                        <option value="featured" className="bg-anand-bg">Featured</option>
                        <option value="price-asc" className="bg-anand-bg">Price: Low to High</option>
                        <option value="price-desc" className="bg-anand-bg">Price: High to Low</option>
                        <option value="newest" className="bg-anand-bg">New Arrivals</option>
                     </select>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {products.map((p) => <ProductCard key={p.id} product={p} />)}
               </div>

               {products.length === 0 && (
                 <div className="py-24 text-center space-y-6">
                    <div className="text-anand-gold opacity-20"><FontAwesomeIcon icon={faGem} size="4x" /></div>
                    <p className="text-anand-text/40 uppercase tracking-[0.2em]">No designs found in this selection.</p>
                    <Link href="/gold" className="btn-anand btn-anand-outline">Reset Filter</Link>
                 </div>
               )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
