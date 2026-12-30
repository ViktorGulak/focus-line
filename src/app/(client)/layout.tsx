import { Header } from "@/components/features/Header/Header";
import { Footer } from "@/components/features/Footer/Footer";
import { getSession } from "@/lib/helpers/session";

export default async function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const session = await getSession();

  return (
    <div className="client-shell">
      <Header user={session}/>
      <main className="client-main">{children}</main>
      <Footer />
    </div>
  );
}