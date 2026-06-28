import { notFound } from "next/navigation";
import { getArticleBySlug, getMDXContent } from "@/lib/mdx";
import { basicsData, advancedData } from "@/lib/data";
import type { Metadata } from "next";
import Link from "next/link";

interface Props {
  params: Promise<{ category: string; slug: string }>;
}

export function generateStaticParams() {
  return [
    ...basicsData.map((item) => ({ category: "basics", slug: item.slug })),
    ...advancedData.map((item) => ({ category: "advanced", slug: item.slug })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  const article = getArticleBySlug(category, slug);
  if (!article) return { title: "文章未找到" };

  return {
    title: article.frontmatter.title,
    description: article.frontmatter.description,
  };
}

function DifficultyStars({ difficulty }: { difficulty: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={`text-sm ${i < difficulty ? "mc-star-filled" : "mc-star-empty"}`}>
          ★
        </span>
      ))}
    </div>
  );
}

export default async function ArticlePage({ params }: Props) {
  const { category, slug } = await params;
  const article = getArticleBySlug(category, slug);

  if (!article) {
    notFound();
  }

  const mdxContent = await getMDXContent(article.content);

  const categoryLabel = category === "basics" ? "基础红石元件" : "进阶红石机械";

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mc-breadcrumb mb-8">
        <Link href="/">首页</Link>
        <span>/</span>
        <Link href={`/${category}`}>{categoryLabel}</Link>
        <span>/</span>
        <span className="text-[#8A7A60]">{article.frontmatter.title}</span>
      </nav>

      {/* Article Header */}
      <header className="mb-10 mc-card !p-8">
        <h1 className="mc-heading text-3xl sm:text-4xl">{article.frontmatter.title}</h1>
        <p className="mt-4 text-lg text-[#8A7A60]">{article.frontmatter.description}</p>

        <div className="mt-6 flex flex-wrap items-center gap-4"
          style={{ borderBottom: "2px solid #1A1814", paddingBottom: "1.5rem" }}>
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#6A6050]">作者</span>
            <span className="text-sm text-[#C0B8A0]">{article.frontmatter.author}</span>
          </div>
          <span className="text-[#4A4438]">|</span>
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#6A6050]">日期</span>
            <span className="text-sm text-[#C0B8A0]">{article.frontmatter.date}</span>
          </div>
          <span className="text-[#4A4438]">|</span>
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#6A6050]">难度</span>
            <DifficultyStars difficulty={article.frontmatter.difficulty} />
          </div>
        </div>
      </header>

      {/* Article Content */}
      <article className="mc-prose">
        {mdxContent}
      </article>

      {/* Back link */}
      <div className="mt-12 pt-8" style={{ borderTop: "2px solid #1A1814" }}>
        <Link href={`/${category}`} className="mc-btn text-xs">
          ← 返回{categoryLabel}列表
        </Link>
      </div>
    </div>
  );
}