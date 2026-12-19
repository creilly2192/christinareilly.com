// Build-time fetch of Tabbed Out's Substack RSS feed, for the homepage
// Writing section. Fail-soft, like albumlog.ts: a network error, non-OK
// response, or unexpected feed shape returns an empty list rather than
// throwing, so a Substack outage never breaks the build. (Substack's feed
// sends no CORS headers, so it can't be fetched from the browser anyway.)
import { XMLParser } from "fast-xml-parser";

const SUBSTACK_FEED_URL = "https://tabbedout.substack.com/feed";

// Substack's bot protection can turn away requests that don't look like a
// feed reader, which is what happened from GitHub's build servers (the
// section went live with no posts while the same fetch worked locally).
// Send a normal User-Agent and say we want RSS.
const FETCH_HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (compatible; RSS reader; +https://christinareilly.com)",
  Accept: "application/rss+xml, application/xml;q=0.9, */*;q=0.8",
};

// Fail-soft, but not silent: log why the list came back empty, so the
// GitHub Actions build log says what went wrong.
const warn = (reason: string) =>
  console.warn(`[substack] no posts for the Writing section: ${reason}`);

export type SubstackPost = {
  title: string;
  subtitle: string;
  url: string;
  // ISO 8601, or null if the feed's pubDate is missing or unparseable.
  // Not shown in the current design, but cheap to keep for later.
  date: string | null;
};

const parser = new XMLParser({
  // A one-post feed would otherwise parse <item> as an object, not an array.
  isArray: (name) => name === "item",
  // Keep every value a string — without this, a title like "2026" would
  // come back as the number 2026.
  parseTagValue: false,
});

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const asText = (value: unknown): string =>
  typeof value === "string" ? value.trim() : "";

const toIsoDate = (value: unknown): string | null => {
  const time = Date.parse(asText(value));
  return Number.isNaN(time) ? null : new Date(time).toISOString();
};

export async function getLatestPosts(limit = 3): Promise<SubstackPost[]> {
  try {
    const res = await fetch(SUBSTACK_FEED_URL, { headers: FETCH_HEADERS });
    if (!res.ok) {
      warn(`feed responded ${res.status} ${res.statusText}`);
      return [];
    }

    const data: unknown = parser.parse(await res.text());
    if (!isRecord(data) || !isRecord(data.rss)) {
      warn("response wasn't an RSS feed");
      return [];
    }
    const { channel } = data.rss;
    if (!isRecord(channel) || !Array.isArray(channel.item)) {
      warn("feed has no posts");
      return [];
    }

    const posts: SubstackPost[] = [];
    // The feed lists posts newest first, so the first valid ones win.
    for (const item of channel.item) {
      if (posts.length >= limit) break;
      if (!isRecord(item)) continue;

      const title = asText(item.title);
      const url = asText(item.link);
      // A post without a title or link can't be shown as a row — skip it.
      if (!title || !url) continue;

      posts.push({
        title,
        subtitle: asText(item.description),
        url,
        date: toIsoDate(item.pubDate),
      });
    }
    return posts;
  } catch (error) {
    warn(error instanceof Error ? error.message : String(error));
    return [];
  }
}
