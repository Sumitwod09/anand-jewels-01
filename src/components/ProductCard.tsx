"use client";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import { Product, formatPrice } from "@/lib/data";
import { useState } from "react";

export default function ProductCard({ product }: { product: Product }) {
  const [wished, setWished] = useState(false);

  return (
    <article className="group luxury-card bg-anand-bg/40 backdrop-blur-sm">
      <div className="relative aspect-square overflow-hidden bg-[#1a1111]">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none">
          {product.badge && (
            <span className="px-3 py-1 bg-anand-gold/90 text-anand-bg text-[10px] uppercase tracking-widest font-bold rounded-full">
              {product.badge}
            </span>
          )}
          {product.isNew && (
            <span className="px-3 py-1 bg-anand-brown text-anand-text text-[10px] uppercase tracking-widest font-bold rounded-full">
              New Arrival
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${wished ? "bg-anand-gold text-anand-bg" : "bg-anand-bg/40 text-anand-text/60 hover:bg-anand-bg/80"}`}
          onClick={(e) => { e.preventDefault(); setWished(!wished); }}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
        >
          <FontAwesomeIcon icon={faHeart} className={wished ? "scale-110" : ""} />
        </button>
      </div>

      <div className="p-6 space-y-3">
        <div className="flex justify-between items-start">
          <p className="text-[10px] uppercase tracking-widest text-anand-gold/60">{product.category}</p>
          <p className="text-[10px] text-anand-text/40">{product.purity} Gold · {product.weightGm}g</p>
        </div>
        <Link href={`/products/${product.slug}`} className="block">
          <h3 className="text-lg font-belleza tracking-wide group-hover:text-anand-gold transition-colors line-clamp-1">{product.name}</h3>
        </Link>
        <div className="flex items-center justify-between pt-2 border-t border-anand-brown/10">
          <p className="text-xl font-medium tracking-tight text-anand-text">{formatPrice(product.retailPrice)}</p>
          <Link href={`/products/${product.slug}`} className="text-[10px] uppercase tracking-[0.2em] text-anand-gold hover:text-anand-text transition-colors">Details →</Link>
        </div>
      </div>
    </article>
  );
}
