import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AdminPanel } from "@/components/AdminPanel";
import { isValidSession, sessionCookieName } from "@/lib/admin-auth";
import { getSiteSettings } from "@/lib/site-settings";

export default async function AdminPage() {
  if (!isValidSession((await cookies()).get(sessionCookieName())?.value)) redirect("/admin/login");
  return <AdminPanel initialSettings={await getSiteSettings()} />;
}
