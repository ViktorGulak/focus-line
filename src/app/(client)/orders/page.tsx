import { redirect } from "next/navigation";
import { getSession } from "@/lib/helpers/session";

export default async function OrdersPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <div className="container" style={{ padding: "48px 16px" }}>
      <h1>Заказы</h1>
      <p>Страница в разработке.</p>
    </div>
  );
}