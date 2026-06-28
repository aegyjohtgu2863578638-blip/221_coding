import fs from "fs";
import path from "path";
import matter from "gray-matter";

interface SearchEntry {
  title: string;
  description: string;
  category: string;
  slug: string;
  url: string;
  difficulty: number;
}

const contentDir = path.join(process.cwd(), "content");
const outputDir = path.join(process.cwd(), "public");

function buildSearchIndex(): void {
  const entries: SearchEntry[] = [];
  const categories = ["basics", "advanced"];

  for (const category of categories) {
    const categoryDir = path.join(contentDir, category);
    if (!fs.existsSync(categoryDir)) continue;

    const files = fs.readdirSync(categoryDir).filter((f) => f.endsWith(".mdx"));

    for (const file of files) {
      const filePath = path.join(categoryDir, file);
      const rawContent = fs.readFileSync(filePath, "utf-8");
      const { data } = matter(rawContent);
      const slug = file.replace(".mdx", "");

      entries.push({
        title: data.title || slug,
        description: data.description || "",
        category,
        slug,
        url: `/${category}/${slug}`,
        difficulty: data.difficulty || 1,
      });
    }
  }

  // Ensure output directory exists
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const outputPath = path.join(outputDir, "search-index.json");
  fs.writeFileSync(outputPath, JSON.stringify(entries, null, 2), "utf-8");
  console.log(`Search index generated: ${outputPath} (${entries.length} entries)`);
}

buildSearchIndex();