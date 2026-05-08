import type { Metadata } from "next";

export const metadata: Metadata = { title: "Checkout" };

const STEPS = ["Cart Review", "Delivery", "Payment", "Confirm"];

export default function CheckoutPage() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 960 }}>
        <h1 style={{ fontFamily: "var(--font-display)", color: "var(--color-brown)", marginBottom: "2rem" }}>Secure Checkout</h1>

        {/* Progress */}
        <div className="checkout-progress">
          {STEPS.map((step, i) => (
            <div key={step} style={{ display: "flex", alignItems: "center", flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
                <div style={{
                  width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                  background: i === 0 ? "var(--color-brown)" : "var(--color-blush)",
                  color: i === 0 ? "white" : "var(--color-brown)",
                  fontWeight: 700, fontSize: ".875rem",
                }}>{i + 1}</div>
                <span style={{ fontSize: ".8rem", fontWeight: i === 0 ? 600 : 400, color: i === 0 ? "var(--color-brown)" : "var(--color-sand)" }}>
                  {step}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div style={{ flex: 1, height: 1, background: "#e0d7d0", margin: "0 .75rem" }} />
              )}
            </div>
          ))}
        </div>

        <div className="responsive-grid-sidebar">
          {/* Form side */}
          <div className="card" style={{ padding: "2rem" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", color: "var(--color-brown)", marginBottom: "1.5rem" }}>
              Delivery Details
            </h2>
            <form id="checkout-form" className="checkout-form">
              <div className="grid-2 mobile-stack">
                <div>
                  <label htmlFor="first-name" className="label">First Name</label>
                  <input id="first-name" type="text" className="input" placeholder="Priya" autoComplete="given-name" />
                </div>
                <div>
                  <label htmlFor="last-name" className="label">Last Name</label>
                  <input id="last-name" type="text" className="input" placeholder="Sharma" autoComplete="family-name" />
                </div>
              </div>
              <div>
                <label htmlFor="checkout-phone" className="label">Phone Number</label>
                <input id="checkout-phone" type="tel" className="input" placeholder="+91 98765 43210" autoComplete="tel" />
              </div>
              <div>
                <label htmlFor="checkout-email" className="label">Email Address</label>
                <input id="checkout-email" type="email" className="input" placeholder="priya@example.com" autoComplete="email" />
              </div>
              <div>
                <label htmlFor="checkout-address" className="label">Street Address</label>
                <input id="checkout-address" type="text" className="input" placeholder="Flat 4B, Shanti Apartments, Linking Road" autoComplete="street-address" />
              </div>
              <div className="checkout-address-grid">
                <div>
                  <label htmlFor="checkout-city" className="label">City</label>
                  <input id="checkout-city" type="text" className="input" placeholder="Mumbai" autoComplete="address-level2" />
                </div>
                <div>
                  <label htmlFor="checkout-state" className="label">State</label>
                  <input id="checkout-state" type="text" className="input" placeholder="Maharashtra" autoComplete="address-level1" />
                </div>
                <div>
                  <label htmlFor="checkout-pincode" className="label">PIN Code</label>
                  <input id="checkout-pincode" type="text" className="input" placeholder="400050" autoComplete="postal-code" />
                </div>
              </div>

              <div>
                <label className="label">Delivery Option</label>
                <div style={{ display: "flex", flexDirection: "column", gap: ".75rem" }}>
                  {[
                    { id: "standard", label: "Standard (5–7 days)", price: "FREE above ₹5,000" },
                    { id: "express",  label: "Express (2 days)",     price: "₹150" },
                    { id: "pickup",   label: "Store Pickup",          price: "FREE" },
                  ].map((opt) => (
                    <label key={opt.id} htmlFor={`delivery-${opt.id}`} style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      padding: ".875rem 1rem", border: "1.5px solid #e0d7d0", borderRadius: "var(--radius-md)", cursor: "pointer",
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: ".75rem" }}>
                        <input type="radio" id={`delivery-${opt.id}`} name="delivery" style={{ accentColor: "var(--color-primary)" }} defaultChecked={opt.id === "standard"} />
                        <span style={{ fontSize: ".9rem" }}>{opt.label}</span>
                      </div>
                      <span style={{ fontSize: ".875rem", color: "var(--color-brown)", fontWeight: 500 }}>{opt.price}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button type="submit" className="btn btn-brown btn-lg w-full" id="proceed-to-payment-btn">
                Proceed to Payment →
              </button>
              <p style={{ textAlign: "center", fontSize: ".78rem", color: "var(--color-sand)" }}>
                🔒 256-bit SSL encrypted · You will not be charged yet
              </p>
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <div className="card" style={{ padding: "1.5rem" }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", color: "var(--color-brown)", marginBottom: "1.25rem" }}>
                Order Summary
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: ".75rem", marginBottom: "1.25rem" }}>
                {[
                  ["Subtotal", "₹85,000"],
                  ["Making Charges", "Included"],
                  ["GST (3%)", "₹2,550"],
                  ["Shipping", "FREE"],
                ].map(([k, v]) => (
                  <div key={k} className="flex-between" style={{ fontSize: ".875rem" }}>
                    <span style={{ color: "var(--color-sand)" }}>{k}</span>
                    <span style={{ fontWeight: 500 }}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: "1px solid #f0e8e0", paddingTop: "1rem" }} className="flex-between">
                <span style={{ fontWeight: 600, color: "var(--color-brown)" }}>Total</span>
                <span style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", fontWeight: 700, color: "var(--color-brown)" }}>₹87,550</span>
              </div>
            </div>

            <div className="checkout-trust-badge">
              💳 &nbsp;Pay via UPI, Cards, Net Banking, EMI, Apple Pay or Google Pay
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
