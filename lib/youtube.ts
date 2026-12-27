const YT = "https://www.googleapis.com/youtube/v3";

async function ytGet(
  accessToken: string,
  path: string,
  params: Record<string, string> = {},
) {
  const url = new URL(`${YT}${path}`);
  Object.entries(params).forEach(([k, v]) =>
    url.searchParams.set(k, v),
  );
  // Send the token as a header: URLs can end up in logs and error reports
  const res = await fetch(url.toString(), {
    cache: "no-store",
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    throw new Error(`YouTube API error: ${res.status}`);
  }
  return res.json();
}

export interface YouTubeVideo {
  title: string;
  channelTitle?: string;
  description?: string;
  tags?: string[];
}

export interface YouTubeChannel {
  title: string;
  thumbnail?: string;
  subscriberCount?: string;
}

export interface YouTubeData {
  channel: YouTubeChannel | null;
  subscriptions: Array<{
    title: string;
    description?: string;
    channelTitle?: string;
  }>;
  videos: YouTubeVideo[];
}

export async function fetchYouTubeData(
  accessToken: string,
): Promise<YouTubeData> {
  let channel: YouTubeChannel | null = null;
  try {
    const ch = await ytGet(accessToken, "/channels", {
      part: "snippet,statistics",
      mine: "true",
    });
    const item = ch.items?.[0];
    if (item) {
      channel = {
        title: item.snippet?.title ?? "Your Channel",
        thumbnail: item.snippet?.thumbnails?.default?.url,
        subscriberCount: item.statistics?.subscriberCount,
      };
    }
  } catch {}

  let subscriptions: YouTubeData["subscriptions"] = [];
  try {
    const sub = await ytGet(accessToken, "/subscriptions", {
      part: "snippet",
      mine: "true",
      maxResults: "50",
    });
    subscriptions = (sub.items ?? []).map((s: any) => ({
      title: s.snippet?.title ?? "Unknown Channel",
      description: s.snippet?.description ?? "",
      channelTitle: s.snippet?.title ?? "",
    }));
  } catch {}

  let videos: YouTubeVideo[] = [];
  try {
    const v = await ytGet(accessToken, "/videos", {
      part: "snippet",
      myRating: "like",
      maxResults: "20",
    });
    videos = (v.items ?? []).map((item: any) => ({
      title: item.snippet?.title ?? "",
      channelTitle: item.snippet?.channelTitle ?? "",
      description: item.snippet?.description ?? "",
      tags: item.snippet?.tags ?? [],
    }));
  } catch {
    try {
      const vp = await ytGet(accessToken, "/videos", {
        part: "snippet",
        chart: "mostPopular",
        maxResults: "20",
        regionCode: "US",
      });
      videos = (vp.items ?? []).map((item: any) => ({
        title: item.snippet?.title ?? "",
        channelTitle: item.snippet?.channelTitle ?? "",
        description: item.snippet?.description ?? "",
        tags: item.snippet?.tags ?? [],
      }));
    } catch {}
  }

  return { channel, subscriptions, videos };
}
