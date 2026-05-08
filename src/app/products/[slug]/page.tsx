import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FEATURED_PRODUCTS, formatPrice } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import { notFound } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShieldHalved, faAward, faHeart, faChevronRight, faStar, faRotate } from "@fortawesome/free-solid-svg-icons";

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = FEATURED_PRODUCTS.find((p) => p.slug === slug);
  if (!product) return { title: "Jewellery Piece Not Found | Anand Jewels" };
  
  const keyword = `Bespoke Handmade ${product.purity} ${product.metalType} ${product.category}`;

  return {
    title: `${product.name} — ${keyword} | Anand Jewels`,
    description: `Shop the ${product.name}, a bespoke piece of ${product.purity} gold artistry. ${product.badge ?? "BIS Hallmarked"} and handcrafted in Mumbai by Anand Jewels.`,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = FEATURED_PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const related = FEATURED_PRODUCTS.filter((p) => p.id !== product.id && p.metalType === product.metalType).slice(0, 4);

  return (
    <article className="bg-anand-bg min-h-screen">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="py-4 border-b border-anand-brown/10 bg-[#1a1111]">
        <div className="luxury-container">
          <ol className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-anand-text/40">
            <li><Link href="/" className="hover:text-anand-gold transition-colors">Home</Link></li>
            <li><FontAwesomeIcon icon={faChevronRight} className="text-[8px]" /></li>
            <li><Link href="/gold" className="hover:text-anand-gold transition-colors font-medium uppercase tracking-widest">{product.category}</Link></li>
            <li><FontAwesomeIcon icon={faChevronRight} className="text-[8px]" /></li>
            <li className="text-anand-gold font-bold uppercase tracking-widest">{product.name}</li>
          </ol>
        </div>
      </nav>

      {/* Main Content */}
      <section className="py-12 md:py-24">
        <div className="luxury-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Visuals */}
            <div className="space-y-6">
               <div className="relative aspect-square rounded-[2rem] overflow-hidden bg-[#1a1111] shadow-2xl border border-anand-brown/10 group">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    priority
                  />
                  {product.badge && (
                    <div className="absolute top-8 left-8 bg-anand-gold/90 text-anand-bg text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full font-bold">
                       {product.badge}
                    </div>
                  )}
               </div>
               <div className="grid grid-cols-3 gap-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="relative aspect-square rounded-2xl overflow-hidden bg-[#1a1111] border border-anand-brown/5 opacity-50 hover:opacity-100 transition-opacity cursor-pointer">
                       <Image src={product.image} alt="" fill className="object-cover" />
                    </div>
                  ))}
               </div>
            </div>

            {/* Info */}
            <div className="space-y-10">
               <div className="space-y-4">
                  <p className="text-anand-gold text-[10px] uppercase tracking-[0.3em] font-bold">The Vault Collection</p>
                  <h1 className="text-5xl font-belleza text-anand-text leading-tight uppercase tracking-wider">{product.name}</h1>
                  <div className="flex items-center gap-4">
                     <div className="flex gap-1 text-anand-gold text-xs">
                        {[...Array(5)].map((_, i) => <FontAwesomeIcon key={i} icon={faStar} />)}
                     </div>
                     <span className="text-[10px] uppercase tracking-widest text-anand-text/40">(48 Verified Appraisals)</span>
                  </div>
               </div>

               <div className="p-8 rounded-3xl bg-[#1a1111] border border-anand-brown/10 space-y-4 shadow-luxury">
                  <p className="text-4xl font-medium tracking-tight text-anand-text">{formatPrice(product.retailPrice)}</p>
                  <p className="text-[10px] uppercase tracking-widest text-anand-text/30">Inclusive of all taxes & BIS Hallmarking charges</p>
                  <div className="pt-4 flex gap-4">
                     <button className="flex-1 btn-anand btn-anand-primary py-4">Bespoke Checkout</button>
                     <button className="p-4 rounded-xl border border-anand-brown/20 text-anand-text hover:bg-anand-brown/10 transition-colors" aria-label="Add to Favorites"><FontAwesomeIcon icon={faHeart} /></button>
                  </div>
               </div>

               <div className="space-y-6 pt-6">
                  <h3 className="text-[10px] uppercase tracking-widest text-anand-gold font-bold border-b border-anand-brown/10 pb-2">Specifications</h3>
                  <div className="grid grid-cols-2 gap-y-4 text-sm">
                     <div className="text-anand-text/40 uppercase tracking-widest text-[10px]">Metal</div>
                     <div className="text-anand-text">{product.purity} {product.metalType}</div>
                     <div className="text-anand-text/40 uppercase tracking-widest text-[10px]">Gross Weight</div>
                     <div className="text-anand-text">{product.weightGm} Grams</div>
                     <div className="text-anand-text/40 uppercase tracking-widest text-[10px]">Certification</div>
                     <div className="text-anand-text">BIS Hallmarked</div>
                     <div className="text-anand-text/40 uppercase tracking-widest text-[10px]">Crafting</div>
                     <div className="text-anand-text">Hand-forged Mumbai</div>
                  </div>
               </div>

               <div className="space-y-4 pt-10 border-t border-anand-brown/10">
                  {[
                    { icon: faShieldHalved, text: "100% Purity · BIS Hallmarked Gold" },
                    { icon: faAward, text: "Official Certificate of Authenticity" },
                    { icon: faRotate, text: "Lifetime Exchange & Buyback" }
                  ].map((t, idx) => (
                    <div key={idx} className="flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-anand-text/60">
                       <FontAwesomeIcon icon={t.icon} className="text-anand-gold" />
                       <span>{t.text}</span>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Content */}
      <section className="py-24 bg-[#0a0606]">
         <div className="luxury-container max-w-3xl text-center space-y-12">
            <h2 className="text-4xl font-belleza">Artisan Story</h2>
            <div className="space-y-6 text-anand-text/60 leading-relaxed text-lg italic font-light">
               <p>&quot;The {product.name} is a testament to the timeless artistry of Indian jewellery-making. Crafted in {product.purity} {product.metalType.toLowerCase()}, each piece is individually hallmarked under the BIS National Jewellery Hallmarking Policy.&quot;</p>
               <p>&quot;Weighing {product.weightGm} grams, this exquisite piece balances grandeur with wearability. Hand-forged in the heart of Mumbai by our master artisans.&quot;</p>
            </div>
            <div className="pt-8">
               <Link href="/custom-order" className="btn-anand btn-anand-outline">Inquire About Bespoke Design</Link>
            </div>
         </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="py-32">
          <div className="luxury-container">
            <div className="text-center mb-16 space-y-4">
              <p className="text-anand-gold text-[10px] uppercase tracking-[0.3em] font-bold">Similar Artistry</p>
              <h2 className="text-5xl font-belleza">You May Also Love</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
