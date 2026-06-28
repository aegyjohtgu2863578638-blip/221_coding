"use client";

interface VideoPlayerProps {
  src: string;
  title?: string;
}

function getBilibiliEmbed(src: string): string | null {
  // BV 号格式
  const bvMatch = src.match(/BV[a-zA-Z0-9]+/);
  if (bvMatch) {
    return `https://player.bilibili.com/player.html?bvid=${bvMatch[0]}&page=1&high_quality=1`;
  }
  // av 号格式
  const avMatch = src.match(/av(\d+)/i);
  if (avMatch) {
    return `https://player.bilibili.com/player.html?aid=${avMatch[1]}&page=1&high_quality=1`;
  }
  return null;
}

function getYoutubeEmbed(src: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]+)/,
  ];
  for (const pattern of patterns) {
    const match = src.match(pattern);
    if (match) {
      return `https://www.youtube.com/embed/${match[1]}`;
    }
  }
  return null;
}

export default function VideoPlayer({ src, title }: VideoPlayerProps) {
  const bilibiliEmbed = getBilibiliEmbed(src);
  const youtubeEmbed = getYoutubeEmbed(src);
  const embedUrl = bilibiliEmbed || youtubeEmbed;

  if (!embedUrl) {
    return (
      <div className="mc-card my-6 p-4 text-center text-sm text-[#6A6050]">
        无法识别视频链接：{src}
      </div>
    );
  }

  return (
    <div className="mc-video-container my-6">
      <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
        <iframe
          src={embedUrl}
          title={title || "视频教程"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
          style={{ border: "none" }}
        />
      </div>
    </div>
  );
}