import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 pt-[calc(56px+40px)]">{children}</main>
      <Footer />
    </div>
  );
}
