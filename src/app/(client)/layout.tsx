import { Header } from "@/components/features/Header/Header";
import { Footer } from "@/components/features/Footer/Footer";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="client-shell">
      <Header />
      <main className="client-main">{children}</main>
      <Footer />
    </div>
  );
}