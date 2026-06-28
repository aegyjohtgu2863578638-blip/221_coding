import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import VideoPlayer from "@/components/VideoPlayer";
import McBlockquote from "@/components/McBlockquote";
import CodeBlock from "@/components/CodeBlock";

export interface Frontmatter {
  title: string;
  description: string;
  author: string;
  date: string;
  difficulty: number;
  coverImage?: string;
}

export interface MDXArticle {
  slug: string;
  frontmatter: Frontmatter;
  content: string;
}

const contentDir = path.join(process.cwd(), "content");

const mdxComponents = {
  VideoPlayer,
  blockquote: McBlockquote,
  pre: CodeBlock,
};

export function getAllArticles(): MDXArticle[] {
  const articles: MDXArticle[] = [];
  const categories = ["basics", "advanced"];

  for (const category of categories) {
    const categoryDir = path.join(contentDir, category);
    if (!fs.existsSync(categoryDir)) continue;

    const files = fs.readdirSync(categoryDir).filter((f) => f.endsWith(".mdx"));

    for (const file of files) {
      const filePath = path.join(categoryDir, file);
      const rawContent = fs.readFileSync(filePath, "utf-8");
      const { data, content } = matter(rawContent);
      const slug = file.replace(".mdx", "");

      articles.push({
        slug,
        frontmatter: {
          title: data.title || slug,
          description: data.description || "",
          author: data.author || "佚名",
          date: data.date || "",
          difficulty: data.difficulty || 1,
          coverImage: data.coverImage,
        },
        content,
      });
    }
  }

  return articles;
}

export function getArticleBySlug(category: string, slug: string): MDXArticle | null {
  const filePath = path.join(contentDir, category, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const rawContent = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(rawContent);

  return {
    slug,
    frontmatter: {
      title: data.title || slug,
      description: data.description || "",
      author: data.author || "佚名",
      date: data.date || "",
      difficulty: data.difficulty || 1,
      coverImage: data.coverImage,
    },
    content,
  };
}

export async function getMDXContent(source: string) {
  const { content } = await compileMDX<Frontmatter>({
    source,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeSlug],
      },
      parseFrontmatter: true,
    },
    components: mdxComponents,
  });

  return content;
}

export function getArticlesByCategory(category: string): MDXArticle[] {
  const categoryDir = path.join(contentDir, category);
  if (!fs.existsSync(categoryDir)) return [];

  const files = fs.readdirSync(categoryDir).filter((f) => f.endsWith(".mdx"));
  const articles: MDXArticle[] = [];

  for (const file of files) {
    const filePath = path.join(categoryDir, file);
    const rawContent = fs.readFileSync(filePath, "utf-8");
    const { data } = matter(rawContent);
    const slug = file.replace(".mdx", "");

    articles.push({
      slug,
      frontmatter: {
        title: data.title || slug,
        description: data.description || "",
        author: data.author || "佚名",
        date: data.date || "",
        difficulty: data.difficulty || 1,
        coverImage: data.coverImage,
      },
      content: "",
    });
  }

  return articles;
}