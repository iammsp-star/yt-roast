"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Loading } from "@/components/Loading";
import { RoastCard } from "@/components/RoastCard";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";
import type { RoastReport } from "@/lib/gemini";

export default function DashboardClient() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [report, setReport] = useState<RoastReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/");
    }
  }, [status, router]);

  const roast = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/roast", { method: "POST" });
      if (!res.ok) throw new Error("Failed to generate roast");
      const data = await res.json();
      setReport(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    roast();
  }, []);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-neonRed/10 flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-8 h-8 text-neonRed" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Roast Failed</h3>
        <p className="text-slate-400 mb-6">{error}</p>
        <Button onClick={roast}>Try Again</Button>
      </div>
    );
  }

  if (!report) {
    return null;
  }

  return (
    <div className="max-w-3xl mx-auto py-8">
      <RoastCard
        report={report}
        channelTitle={
          (session?.user as any)?.name ?? session?.user?.email ?? undefined
        }
        onReset={roast}
      />
    </div>
  );
}
