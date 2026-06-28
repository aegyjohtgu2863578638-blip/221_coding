"use client";

import { useEffect, useState, useRef } from "react";

interface BilibiliCoverProps {
  videoUrl: string;
  title: string;
}

function extractVideoId(url: string): { type: "bvid" | "aid"; value: string } | null {
  const bvMatch = url.match(/BV[a-zA-Z0-9]+/);
  if (bvMatch) return { type: "bvid", value: bvMatch[0] };
  const avMatch = url.match(/av(\d+)/i);
  if (avMatch) return { type: "aid", value: avMatch[1] };
  return null;
}

// 使用 JSONP 方式绕过 CORS 限制
function fetchBilibiliCover(videoId: { type: "bvid" | "aid"; value: string }): Promise<string> {
  return new Promise((resolve, reject) => {
    const callbackName = `bilibili_jsonp_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const apiUrl =
      videoId.type === "bvid"
        ? `https://api.bilibili.com/x/web-interface/view?bvid=${videoId.value}&callback=${callbackName}`
        : `https://api.bilibili.com/x/web-interface/view?aid=${videoId.value}&callback=${callbackName}`;

    const script = document.createElement("script");
    script.src = apiUrl;

    const timeout = setTimeout(() => {
      cleanup();
      reject(new Error("timeout"));
    }, 8000);

    (window as unknown as Record<string, unknown>)[callbackName] = (data: { data?: { pic?: string } }) => {
      clearTimeout(timeout);
      cleanup();
      if (data?.data?.pic) {
        // B站封面可能返回 http 链接，转为 https
        resolve(data.data.pic.replace(/^http:/, "https:"));
      } else {
        reject(new Error("no cover"));
      }
    };

    script.onerror = () => {
      clearTimeout(timeout);
      cleanup();
      reject(new Error("script error"));
    };

    function cleanup() {
      delete (window as unknown as Record<string, unknown>)[callbackName];
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    }

    document.head.appendChild(script);
  });
}

export default function BilibiliCover({ videoUrl, title }: BilibiliCoverProps) {
  const [coverUrl, setCoverUrl] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    const videoId = extractVideoId(videoUrl);
    if (!videoId) {
      setLoading(false);
      return;
    }

    fetchBilibiliCover(videoId)
      .then((url) => {
        if (mountedRef.current) setCoverUrl(url);
      })
      .catch(() => {})
      .finally(() => {
        if (mountedRef.current) setLoading(false);
      });

    return () => {
      mountedRef.current = false;
    };
  }, [videoUrl]);

  return (
    <div
      className="relative flex h-48 items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #1A1814 0%, #25221C 100%)",
        borderBottom: "3px solid #1A1814",
      }}
    >
      {loading && (
        <div className="flex flex-col items-center gap-2">
          <div className="h-8 w-8 animate-pulse rounded-sm"
            style={{ background: "#3A3628", border: "2px solid #1A1814" }} />
          <span className="font-pixel text-[10px] text-[#4A4438]">加载中...</span>
        </div>
      )}
      {!loading && coverUrl && (
        <img
          src={coverUrl}
          alt={title}
          className="h-full w-full object-cover"
          style={{ imageRendering: "auto" }}
          referrerPolicy="no-referrer"
          crossOrigin="anonymous"
        />
      )}
      {!loading && !coverUrl && (
        <span className="text-5xl opacity-20"
          style={{ filter: "drop-shadow(2px 2px 0 rgba(0,0,0,0.5))" }}>
          🏛️
        </span>
      )}
      {/* Play button overlay */}
      <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 hover:opacity-100 transition-opacity">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-redstone/80"
          style={{ border: "3px solid #1A1814", boxShadow: "0 4px 0 #5A1008" }}>
          <svg className="h-6 w-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>
    </div>
  );
}