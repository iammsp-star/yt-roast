import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Providers } from "@/components/Providers";

async function LandingContent() {
  const session = await getServerSession(authOptions);
  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
      <div className="max-w-2xl">
        <div className="inline-block p-3 rounded-xl border border-neonPurple/40 bg-neonPurple/5 mb-6">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white">
            Tube<span className="text-neonRed">Roast</span>
          </h1>
          <p className="mt-4 text-xl text-slate-400">
            Your YouTube history, analyzed by AI and roasted mercilessly.
          </p>
        </div>

        <div className="space-y-4">
          <a
            href="/api/auth/signin/google"
            className="block w-full md:w-auto px-8 py-4 rounded-xl font-bold text-xl text-white bg-neonRed hover:bg-neonRed/90 transition-all shadow-[0_0_20px_rgba(255,0,85,0.6)] border border-neonRed/30"
          >
            Login with Google & Get Roasted
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-500 uppercase tracking-widest">
          <div className="border border-neonPurple/20 p-4 rounded-xl">Brain Rot Score</div>
          <div className="border border-neonPurple/20 p-4 rounded-xl">Red Flags</div>
          <div className="border border-neonPurple/20 p-4 rounded-xl">Emotional Damage</div>
        </div>

        <p className="mt-10 text-[10px] text-slate-600 uppercase tracking-widest">
          TubeRoast &middot; Unauthorized fun &middot; No actual therapists were harmed
        </p>
      </div>
    </main>
  );
}

export default function LandingPage() {
  return <Providers><LandingContent /></Providers>;
}
