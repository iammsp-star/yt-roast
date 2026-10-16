import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { fetchYouTubeData } from "@/lib/youtube";
import { generateYouTubeRoast } from "@/lib/gemini";
import type { RoastReport } from "@/lib/gemini";

export async function POST(): Promise<Response> {
  const session = await getServerSession(authOptions);
  const accessToken = (session as any)?.accessToken;
  if (!accessToken) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const youtubeData = await fetchYouTubeData(accessToken as string);
    const report = await generateYouTubeRoast(youtubeData);
    return Response.json(report);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Roast generation failed";
    return Response.json({ error: message }, { status: 500 });
  }
}
