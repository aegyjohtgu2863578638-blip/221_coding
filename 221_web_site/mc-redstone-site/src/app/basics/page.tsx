import Link from "next/link";
import { basicsData } from "@/lib/data";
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

export default function BasicsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="mc-heading text-3xl">基础红石元件</h1>
        <p className="mt-4 text-[#8A7A60]">
          从最基础的元件开始，系统学习红石科技的每一个组成部分
        </p>
        <div className="mc-divider" />
      </div>

      {/* Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {basicsData.map((item, idx) => (
          <Link
            key={item.slug}
            href={`/basics/${item.slug}`}
            className="group mc-card-grass mc-card-animated flex flex-col animate-fade-in-up"
            style={{ animationDelay: `${idx * 80}ms` }}
          >
            <div className="flex items-start justify-between">
              <div className="transition-transform duration-300 group-hover:rotate-6">
                <MinecraftIcon
                  name={item.mcIcon as "redstone-dust" | "redstone-torch" | "repeater" | "comparator" | "observer" | "piston" | "hopper" | "dispenser"}
                  size={40}
                />
              </div>
              <DifficultyStars difficulty={item.difficulty} />
            </div>
            <h3 className="mt-4 font-display text-2xl text-[#FFE8D8] group-hover:text-[#FF8060] transition-colors"
              style={{ textShadow: "1px 1px 0 rgba(0,0,0,0.4)" }}>
              {item.title}
            </h3>
            <p className="mt-2 flex-1 text-sm text-[#8A7A60] leading-relaxed">
              {item.description}
            </p>
            <span className="mt-4 text-xs text-[#6A5040] group-hover:text-[#FF8060] transition-colors">
              阅读攻略 →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}