import { redirect } from "next/navigation";
import { getSession } from "@/lib/helpers/session";

export default async function AdminPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  if (session.role !== "ADMIN") redirect("/");

  return (
    <div className="container" style={{ padding: "48px 16px" }}>
      <h1>Админ-панель</h1>
      <p>Страница в разработке.</p>
    </div>
  );
}