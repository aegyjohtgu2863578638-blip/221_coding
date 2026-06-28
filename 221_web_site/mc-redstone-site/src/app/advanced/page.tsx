import Link from "next/link";
import { advancedData } from "@/lib/data";
import BilibiliCover from "@/components/BilibiliCover";
import MinecraftIcon from "@/components/MinecraftIcon";

function DifficultyStars({ difficulty }: { difficulty: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={`text-xs ${i < difficulty ? "mc-star-filled" : "mc-star-empty"}`}>
          ★
        </span>
      ))}
    </div>
  );
}

export default function AdvancedPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="text-center">
        <h1 className="mc-heading text-3xl">进阶红石机械</h1>
        <p className="mt-4 text-[#8A7A60]">
          学习建造实用的生存红石机器，从自动农场到大型存储系统
        </p>
        <div className="mc-divider" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {advancedData.map((item, idx) => (
          <div key={item.slug} className="mc-card mc-card-animated flex flex-col overflow-hidden group animate-fade-in-up"
            style={{ animationDelay: `${idx * 80}ms` }}>
            {/* Video cover - clickable to detail page */}
            <Link href={`/advanced/${item.slug}`} className="-mx-6 -mt-6 mb-4 block mc-cover-hover">
              <BilibiliCover videoUrl={item.videoUrl} title={item.title} />
            </Link>

            {/* MC Icon + Title */}
            <div className="flex items-center gap-3 mb-2">
              <MinecraftIcon
                name={item.mcIcon as "grass-block" | "piston" | "chest" | "dispenser" | "observer"}
                size={36}
              />
              <Link
                href={`/advanced/${item.slug}`}
                className="font-display text-2xl text-[#FFE8D8] hover:text-[#FF8060] transition-colors"
                style={{ textShadow: "1px 1px 0 rgba(0,0,0,0.4)" }}
              >
                {item.title}
              </Link>
            </div>

            <div className="mt-2 flex items-center gap-2 flex-wrap">
              <span className="mc-tag mc-tag-red">UP主</span>
              <span className="text-sm text-[#8A7A60]">{item.author}</span>
              <span className="text-[#4A4438] text-xs">|</span>
              <span className="text-xs" style={{ color: "#FF8060" }}>{item.viewCount} 播放</span>
              <span className="text-[#4A4438] text-xs">|</span>
              <DifficultyStars difficulty={item.difficulty} />
            </div>

            <p className="mt-3 flex-1 text-sm text-[#8A7A60] leading-relaxed">
              {item.description}
            </p>

            <div className="mt-4 flex gap-2">
              <Link
                href={`/advanced/${item.slug}`}
                className="mc-btn flex-1 inline-flex items-center justify-center gap-1 text-xs"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                查看详情
              </Link>

              <a
                href={item.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mc-btn-primary inline-flex items-center justify-center gap-1 text-xs"
                style={{ minWidth: "120px" }}
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                </svg>
                观看视频
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}