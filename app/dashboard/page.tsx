import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Providers } from "@/components/Providers";
import DashboardClient from "@/components/DashboardClient";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!(session as any)?.accessToken) {
    redirect("/");
  }

  return (
    <Providers>
      <DashboardClient />
    </Providers>
  );
}
