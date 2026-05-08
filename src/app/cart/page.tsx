import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Your Cart",
};

export default function CartPage() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 900 }}>
        <h1 style={{ fontFamily: "var(--font-display)", color: "var(--color-brown)", marginBottom: "2rem" }}>Your Shopping Bag</h1>

        {/* Empty state */}
        <div style={{ textAlign: "center", padding: "4rem 0" }}>
          <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>💍</div>
          <h2 style={{ fontFamily: "var(--font-display)", color: "var(--color-brown)", marginBottom: ".75rem" }}>Your bag is empty</h2>
          <p style={{ color: "var(--color-sand)", marginBottom: "2rem" }}>Add something beautiful to your cart</p>
          <Link href="/gold" className="btn btn-brown btn-lg">Shop Now</Link>
        </div>

        {/* When cart has items — structure ready for dynamic data */}
        {/* Cart items list, price summary, proceed to checkout button */}
      </div>
    </section>
  );
}
