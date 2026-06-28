import fs from "fs";
import path from "path";
import { advancedData, showcaseData } from "../src/lib/data";

interface CoverMap {
  [videoUrl: string]: string;
}

function extractVideoId(url: string): { type: "bvid" | "aid"; value: string } | null {
  const bvMatch = url.match(/BV[a-zA-Z0-9]+/);
  if (bvMatch) return { type: "bvid", value: bvMatch[0] };
  const avMatch = url.match(/av(\d+)/i);
  if (avMatch) return { type: "aid", value: avMatch[1] };
  return null;
}

async function fetchCover(videoUrl: string): Promise<string | null> {
  const videoId = extractVideoId(videoUrl);
  if (!videoId) return null;

  const apiUrl =
    videoId.type === "bvid"
      ? `https://api.bilibili.com/x/web-interface/view?bvid=${videoId.value}`
      : `https://api.bilibili.com/x/web-interface/view?aid=${videoId.value}`;

  try {
    const res = await fetch(apiUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        Referer: "https://www.bilibili.com/",
      },
    });
    const data = await res.json();
    if (data?.data?.pic) {
      // 转为 https
      return data.data.pic.replace(/^http:/, "https:");
    }
  } catch (e) {
    console.error(`Failed to fetch cover for ${videoUrl}:`, e);
  }
  return null;
}

async function main() {
  const coverMap: CoverMap = {};

  const allVideos = [
    ...advancedData.map((item) => ({ url: item.videoUrl, label: item.title })),
    ...showcaseData.map((item) => ({ url: item.videoUrl, label: item.title })),
  ];

  for (const video of allVideos) {
    const cover = await fetchCover(video.url);
    if (cover) {
      coverMap[video.url] = cover;
      console.log(`✓ ${video.label}`);
    } else {
      console.log(`✗ ${video.label} (no cover)`);
    }
    // 避免请求过快
    await new Promise((r) => setTimeout(r, 200));
  }

  const outputDir = path.join(process.cwd(), "public");
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const outputPath = path.join(outputDir, "cover-urls.json");
  fs.writeFileSync(outputPath, JSON.stringify(coverMap, null, 2), "utf-8");
  console.log(`\nCover URLs saved to ${outputPath} (${Object.keys(coverMap).length} entries)`);
}

main();