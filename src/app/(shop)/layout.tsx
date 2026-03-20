import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import RouteTransition from "@/components/layout/RouteTransition";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1" style={{ paddingTop: "5.75rem" }}>
        <RouteTransition>{children}</RouteTransition>
      </main>
      <Footer />
    </div>
  );
}
