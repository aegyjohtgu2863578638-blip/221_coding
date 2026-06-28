import { notFound } from "next/navigation";
import { showcaseData, type ShowcaseItem } from "@/lib/data";
import type { Metadata } from "next";
import Link from "next/link";
import MinecraftIcon from "@/components/MinecraftIcon";
import VideoPlayer from "@/components/VideoPlayer";
import BilibiliCover from "@/components/BilibiliCover";

interface Props {
  params: Promise<{ slug: string }>;
}

function getShowcaseItem(slug: string): ShowcaseItem | undefined {
  return showcaseData.find((item) => item.slug === slug);
}

export async function generateStaticParams() {
  return showcaseData.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getShowcaseItem(slug);
  if (!item) return { title: "作品未找到" };

  return {
    title: item.title,
    description: item.description,
  };
}

export default async function ShowcaseDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = getShowcaseItem(slug);

  if (!item) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mc-breadcrumb mb-8">
        <Link href="/">首页</Link>
        <span>/</span>
        <Link href="/showcase">社区神仙建筑</Link>
        <span>/</span>
        <span className="text-[#8A7A60]">{item.title}</span>
      </nav>

      {/* Video Cover */}
      <div className="mc-video-container mb-10">
        <BilibiliCover videoUrl={item.videoUrl} title={item.title} />
      </div>

      {/* Article Header */}
      <header className="mb-10 mc-card !p-8">
        <div className="flex items-center gap-4">
          <MinecraftIcon name={item.icon as "redstone-block" | "command-block" | "crafting-table" | "book"} size={56} />
          <div>
            <h1 className="mc-heading text-3xl sm:text-4xl">{item.title}</h1>
            <p className="mt-3 text-lg text-[#8A7A60]">{item.description}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4"
          style={{ borderBottom: "2px solid #1A1814", paddingBottom: "1.5rem" }}>
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#6A6050]">作者</span>
            <span className="text-sm text-[#C0B8A0]">{item.author}</span>
          </div>
          <span className="text-[#4A4438]">|</span>
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#6A6050]">播放量</span>
            <span className="mc-tag mc-tag-red">{item.viewCount}</span>
          </div>
          <span className="text-[#4A4438]">|</span>
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#6A6050]">分类</span>
            <span className="text-sm" style={{ color: "#FF8060" }}>红石巨佬工程</span>
          </div>
        </div>
      </header>

      {/* Introduction */}
      <section className="mb-10 mc-card !p-8">
        <h2 className="mc-heading text-xl mb-4">作品介绍</h2>
        <div className="mc-divider !my-4" />
        <p className="text-[#B0A898] leading-relaxed text-base">
          {item.intro}
        </p>
      </section>

      {/* Video Section */}
      <section className="mb-10">
        <h2 className="mc-heading text-xl mb-4">视频教程</h2>
        <div className="mc-divider !my-4" />
        <VideoPlayer src={item.videoUrl} title={item.title} />

        {/* External link button */}
        <div className="mt-4 flex justify-center">
          <a
            href={item.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mc-btn-primary inline-flex items-center gap-2 text-xs"
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
            </svg>
            在 Bilibili 打开观看
          </a>
        </div>
      </section>

      {/* Back link */}
      <div className="mt-12 pt-8" style={{ borderTop: "2px solid #1A1814" }}>
        <Link href="/showcase" className="mc-btn text-xs">
          ← 返回社区神仙建筑列表
        </Link>
      </div>
    </div>
  );
}