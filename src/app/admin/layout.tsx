import type { Metadata } from "next";
import AdminSidebar from "@/components/admin/AdminSidebar";
import "../globals.css";

export const metadata: Metadata = {
  title: { default: "Admin Panel", template: "%s | Anand Jewels Admin" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#0a0606] min-h-screen text-white">
      <AdminSidebar />
      <div className="lg:pl-72 pt-16 lg:pt-0">
        <main className="p-6 md:p-12 max-w-7xl mx-auto">
           {children}
        </main>
      </div>
    </div>
  );
}
