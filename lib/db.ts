import fs from "fs";
import path from "path";
import os from "os";
import { Redis } from "@upstash/redis";
import { customAlphabet } from "nanoid";
import {
  buildLinkItem,
  decodeLinkSlug,
  generateDeepLinks,
  isValidWebUrl,
  type LinkItem,
} from "./deeplink";

export type { LinkItem };

const nanoid = customAlphabet("23456789abcdefghijkmnopqrstuvwxyz", 6);
const REDIS_KEY_PREFIX = "link:";

// In-memory global store & Redis client cache for warm serverless invocations
declare global {
  // eslint-disable-next-line no-var
  var __APP_OPENER_DB__: Record<string, LinkItem> | undefined;
  // eslint-disable-next-line no-var
  var __APP_OPENER_REDIS__: Redis | undefined;
}

function getRedisClient(): Redis | null {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    return null;
  }

  if (!globalThis.__APP_OPENER_REDIS__) {
    globalThis.__APP_OPENER_REDIS__ = new Redis({ url, token });
  }
  return globalThis.__APP_OPENER_REDIS__;
}

function getInitialSampleData(): LinkItem[] {
  const sample1Url = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
  const dl1 = generateDeepLinks(sample1Url);

  const sample2Url = "https://www.instagram.com/natgeo";
  const dl2 = generateDeepLinks(sample2Url);

  const sample3Url = "https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT";
  const dl3 = generateDeepLinks(sample3Url);

  return [
    {
      id: "yt-sample",
      originalUrl: sample1Url,
      platform: "youtube",
      title: "YouTube Video",
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      deepLinks: {
        iosUrl: dl1.iosUrl,
        androidIntent: dl1.androidIntent,
        webFallback: dl1.webFallback,
      },
    },
    {
      id: "insta-sample",
      originalUrl: sample2Url,
      platform: "instagram",
      title: "National Geographic on Instagram",
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      deepLinks: {
        iosUrl: dl2.iosUrl,
        androidIntent: dl2.androidIntent,
        webFallback: dl2.webFallback,
      },
    },
    {
      id: "spotify-sample",
      originalUrl: sample3Url,
      platform: "spotify",
      title: "Track on Spotify",
      createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
      deepLinks: {
        iosUrl: dl3.iosUrl,
        androidIntent: dl3.androidIntent,
        webFallback: dl3.webFallback,
      },
    },
  ];
}

function getDbFilePath(): { readPaths: string[]; writePath: string } {
  const localFile = path.join(process.cwd(), "data", "links.json");
  const tmpFile = path.join(os.tmpdir(), "app_opener_links.json");

  const isServerless = Boolean(
    process.env.VERCEL ||
    process.env.AWS_LAMBDA_FUNCTION_NAME ||
    process.env.LAMBDA_TASK_ROOT
  );

  return {
    readPaths: [localFile, tmpFile],
    writePath: isServerless ? tmpFile : localFile,
  };
}

function readLocalDB(): Record<string, LinkItem> {
  if (globalThis.__APP_OPENER_DB__) {
    return globalThis.__APP_OPENER_DB__;
  }

  const { readPaths } = getDbFilePath();
  const merged: Record<string, LinkItem> = {};

  for (const filePath of readPaths) {
    try {
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, "utf8");
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          Object.assign(merged, parsed);
        }
      }
    } catch {
      // Ignore read errors
    }
  }

  if (Object.keys(merged).length === 0) {
    const samples = getInitialSampleData();
    for (const item of samples) {
      merged[item.id] = item;
    }
  }

  globalThis.__APP_OPENER_DB__ = merged;
  return merged;
}

function writeLocalDB(data: Record<string, LinkItem>) {
  globalThis.__APP_OPENER_DB__ = data;

  const { writePath } = getDbFilePath();
  try {
    const dir = path.dirname(writePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(writePath, JSON.stringify(data, null, 2), "utf8");
  } catch (err) {
    const tmpFile = path.join(os.tmpdir(), "app_opener_links.json");
    if (writePath !== tmpFile) {
      try {
        fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), "utf8");
        return;
      } catch {
        // Fallback to in-memory only
      }
    }
    console.warn("Storage warning: Could not persist to disk, using in-memory store:", err);
  }
}

export async function getAllLinks(): Promise<LinkItem[]> {
  const localMap = readLocalDB();
  const redis = getRedisClient();

  if (redis) {
    try {
      const keys = await redis.keys(`${REDIS_KEY_PREFIX}*`);
      if (keys.length > 0) {
        const items = await redis.mget<LinkItem[]>(...keys);
        const merged: Record<string, LinkItem> = { ...localMap };
        for (const item of items) {
          if (item && item.id) {
            merged[item.id] = item;
          }
        }
        return Object.values(merged).sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      }
    } catch (err) {
      console.error("Redis getAllLinks error:", err);
    }
  }

  return Object.values(localMap).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getLinkById(id: string): Promise<LinkItem | null> {
  if (!id) return null;

  // 1. Stateless base64url compatibility for any previously encoded links
  const decodedUrl = decodeLinkSlug(id);
  if (decodedUrl) {
    return buildLinkItem(id, decodedUrl);
  }

  const slug = id.toLowerCase();

  // 2. Persistent Upstash Redis lookup
  const redis = getRedisClient();
  if (redis) {
    try {
      const item = await redis.get<LinkItem>(`${REDIS_KEY_PREFIX}${slug}`);
      if (item) {
        return item;
      }
    } catch (err) {
      console.error("Redis getLinkById error:", err);
    }
  }

  // 3. Fallback to bundled / sample database
  const localDb = readLocalDB();
  if (localDb[slug]) {
    return localDb[slug];
  }

  return null;
}

export async function createLink(params: {
  url: string;
}): Promise<{ success: boolean; link?: LinkItem; error?: string }> {
  let { url } = params;

  url = url.trim();
  if (!url) {
    return { success: false, error: "URL is required." };
  }

  if (!isValidWebUrl(url)) {
    return {
      success: false,
      error: "Please enter a valid website or app destination URL (e.g. youtube.com or instagram.com).",
    };
  }

  if (!/^https?:\/\//i.test(url)) {
    url = `https://${url}`;
  }

  try {
    new URL(url);
  } catch {
    return { success: false, error: "Enter a valid web URL." };
  }

  const redis = getRedisClient();
  const localDb = readLocalDB();

  let slug: string;
  if (redis) {
    do {
      slug = nanoid();
    } while ((await redis.exists(`${REDIS_KEY_PREFIX}${slug}`)) > 0 || Boolean(localDb[slug]));

    const newLink = buildLinkItem(slug, url);
    await redis.set(`${REDIS_KEY_PREFIX}${slug}`, newLink);
    return { success: true, link: newLink };
  }

  // Local fallback if Redis env vars are not configured
  do {
    slug = nanoid();
  } while (localDb[slug]);

  const newLink = buildLinkItem(slug, url);
  localDb[slug] = newLink;
  writeLocalDB(localDb);

  return { success: true, link: newLink };
}

export async function deleteLink(id: string): Promise<boolean> {
  const slug = id.toLowerCase();
  const redis = getRedisClient();

  if (redis) {
    const deleted = await redis.del(`${REDIS_KEY_PREFIX}${slug}`);
    if (deleted > 0) {
      return true;
    }
  }

  const localDb = readLocalDB();
  if (!localDb[slug]) return false;

  delete localDb[slug];
  writeLocalDB(localDb);
  return true;
}
