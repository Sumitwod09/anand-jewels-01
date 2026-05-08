import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Sign In or Create Account" };

export default function AuthPage() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 460 }}>
        <div className="card" style={{ padding: "2.5rem" }}>
          <div className="text-center" style={{ marginBottom: "2rem" }}>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.75rem", color: "var(--color-brown)", marginBottom: ".5rem" }}>
              Welcome Back
            </h1>
            <p style={{ color: "var(--color-sand)", fontSize: ".9rem" }}>Sign in to track orders, view wishlist, and enjoy faster checkout</p>
          </div>

          {/* Email OTP */}
          <form id="auth-form" style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div>
              <label htmlFor="auth-email" className="label">Email or Phone</label>
              <input id="auth-email" type="text" className="input" placeholder="you@example.com or +91 98765 43210" autoComplete="email" />
            </div>
            <button type="submit" className="btn btn-brown btn-lg" style={{ width: "100%" }} id="send-otp-btn">
              Send OTP
            </button>
          </form>

          <div className="divider">or</div>

          {/* Google OAuth */}
          <button className="btn btn-outline" style={{ width: "100%", gap: ".75rem" }} id="google-signin-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          <p style={{ textAlign: "center", fontSize: ".8rem", color: "var(--color-sand)", marginTop: "1.5rem" }}>
            By continuing, you agree to our{" "}
            <Link href="/terms" style={{ color: "var(--color-primary)" }}>Terms</Link> and{" "}
            <Link href="/privacy" style={{ color: "var(--color-primary)" }}>Privacy Policy</Link>.
          </p>

          <div className="divider">guest checkout</div>
          <Link href="/checkout" className="btn btn-ghost" style={{ width: "100%", justifyContent: "center" }}>
            Continue as Guest →
          </Link>
        </div>
      </div>
    </section>
  );
}
