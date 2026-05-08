import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bespoke Request | Anand Jewels",
  description: "Design your dream jewellery. Our artisans will craft a bespoke piece just for you — from bridal sets to heirloom gold necklaces.",
};

export default function CustomOrderPage() {
  return (
    <section className="py-24 bg-anand-bg min-h-screen">
      <div className="luxury-container max-w-2xl">
        <div className="text-center mb-16 space-y-6">
          <div className="inline-block px-4 py-1.5 rounded-full bg-anand-brown/10 text-anand-gold text-[10px] uppercase tracking-[0.2em] font-bold border border-anand-brown/20">
            Artisan Concierge
          </div>
          <h1 className="text-5xl font-belleza text-anand-text">Bespoke Request</h1>
          <p className="text-anand-text/50 max-w-sm mx-auto leading-relaxed">
            Share your vision and our master craftsmen in Mumbai will bring your unique gold artistry to life.
          </p>
        </div>

        <div className="p-8 md:p-12 rounded-[2rem] bg-[#1a1111] border border-anand-brown/10 shadow-luxury animate-slide-up">
          <form id="custom-order-form" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="custom-name" className="text-[10px] uppercase tracking-widest text-anand-gold font-bold">Your Name *</label>
                <input id="custom-name" type="text" className="input-anand" placeholder="Priya Sharma" required />
              </div>
              <div className="space-y-2">
                <label htmlFor="custom-phone" className="text-[10px] uppercase tracking-widest text-anand-gold font-bold">WhatsApp Number *</label>
                <input id="custom-phone" type="tel" className="input-anand" placeholder="+91 70213 84681" required />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="custom-email" className="text-[10px] uppercase tracking-widest text-anand-gold font-bold">Email Address *</label>
              <input id="custom-email" type="email" className="input-anand" placeholder="priya@example.com" required />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="jewellery-type" className="text-[10px] uppercase tracking-widest text-anand-gold font-bold">Category *</label>
                <select id="jewellery-type" className="input-anand appearance-none bg-[#1a1111]" required>
                  <option value="" className="bg-anand-bg">Select type…</option>
                  {["Bespoke Necklace", "Bridal Set", "Artisan Ring", "Earrings", "Kadha Bangles", "Other Gold Art"].map((t) => (
                    <option key={t} value={t} className="bg-anand-bg">{t}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label htmlFor="metal-type" className="text-[10px] uppercase tracking-widest text-anand-gold font-bold">Gold Purity</label>
                <select id="metal-type" className="input-anand appearance-none bg-[#1a1111]">
                  {["22K Solid Gold", "18K Solid Gold", "14K Solid Gold", "Rose Gold 18K"].map((m) => (
                    <option key={m} value={m} className="bg-anand-bg">{m}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="custom-description" className="text-[10px] uppercase tracking-widest text-anand-gold font-bold">Design Vision *</label>
              <textarea
                id="custom-description"
                className="input-anand min-h-[150px] resize-none"
                placeholder="Describe your design — inspiration, occasion, gems, or weight preference..."
                required
              />
            </div>

            <button type="submit" className="w-full btn-anand btn-anand-primary py-4 text-base tracking-[0.3em] font-bold">
              Submit Bespoke Request ✦
            </button>

            <div className="text-center space-y-2">
               <p className="text-[10px] text-anand-text/30 uppercase tracking-widest">
                  Our artisans will reach out within 24 hours.
               </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
