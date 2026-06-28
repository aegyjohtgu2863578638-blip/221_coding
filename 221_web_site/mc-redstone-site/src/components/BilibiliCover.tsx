"use client";

import { useEffect, useState, useRef } from "react";

interface BilibiliCoverProps {
  videoUrl: string;
  title: string;
}

// 全局缓存封面映射表，避免重复请求
let coverMapPromise: Promise<Record<string, string>> | null = null;

function getCoverMap(): Promise<Record<string, string>> {
  if (!coverMapPromise) {
    coverMapPromise = fetch(`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/cover-urls.json`)
      .then((res) => res.json())
      .catch(() => ({}));
  }
  return coverMapPromise;
}

export default function BilibiliCover({ videoUrl, title }: BilibiliCoverProps) {
  const [coverUrl, setCoverUrl] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;

    getCoverMap()
      .then((map) => {
        if (mountedRef.current) {
          setCoverUrl(map[videoUrl] || "");
        }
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