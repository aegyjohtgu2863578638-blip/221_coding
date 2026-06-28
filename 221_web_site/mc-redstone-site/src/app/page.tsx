import Link from "next/link";
import MinecraftIcon from "@/components/MinecraftIcon";

const guideCards = [
  {
    title: "基础入门",
    description: "从红石粉、红石火把开始，系统学习每一种红石元件的特性和用法。",
    href: "/basics",
    icon: "redstone-dust",
  },
  {
    title: "实用机器",
    description: "学习建造自动农场、树场、物品分类机等实用的生存红石机器。",
    href: "/advanced",
    icon: "piston",
  },
  {
    title: "巨佬工程",
    description: "欣赏红石计算器、音乐盒、神经网络等令人惊叹的社区作品。",
    href: "/showcase",
    icon: "nether-star",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="mc-hero-block relative overflow-hidden">
        {/* Floating particles */}
        <div className="mc-particle" style={{ top: "15%", left: "10%", animationDelay: "0s" }} />
        <div className="mc-particle" style={{ top: "25%", left: "25%", animationDelay: "0.5s" }} />
        <div className="mc-particle" style={{ top: "60%", left: "75%", animationDelay: "1s" }} />
        <div className="mc-particle" style={{ top: "20%", left: "85%", animationDelay: "1.5s" }} />
        <div className="mc-particle" style={{ top: "70%", left: "15%", animationDelay: "2s" }} />
        <div className="mc-particle" style={{ top: "40%", left: "50%", animationDelay: "2.5s" }} />
        <div className="mc-particle" style={{ top: "80%", left: "40%", animationDelay: "3s" }} />
        <div className="mc-particle" style={{ top: "10%", left: "60%", animationDelay: "3.5s" }} />

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="text-center">
            {/* Pixel art pickaxe decoration */}
            <div className="mb-8 inline-flex justify-center animate-float">
              <MinecraftIcon name="diamond-pickaxe" size={64} />
            </div>
            <h1 className="font-pixel text-3xl leading-tight sm:text-4xl lg:text-5xl animate-fade-in"
              style={{ textShadow: "3px 3px 0 rgba(0,0,0,0.6)" }}>
              <span className="mc-glow" style={{ color: "#FF5030" }}>掌握红石科技</span>
              <br />
              <span className="text-2xl sm:text-3xl lg:text-4xl text-[#FFE8D8]"
                style={{ textShadow: "2px 2px 0 rgba(0,0,0,0.5)" }}>
                从入门到生电
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-[#8A7A60] animate-fade-in animate-delay-200">
              最全面的 Minecraft 红石科技攻略网站，覆盖从基础元件到复杂机械的全部内容，助你成为红石大师。
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center animate-fade-in animate-delay-300">
              <Link href="/basics" className="mc-btn-primary mc-btn-ripple inline-flex items-center gap-2">
                <MinecraftIcon name="redstone-dust" size={20} />
                开始学习
              </Link>
              <Link href="/showcase" className="mc-btn-outline mc-btn-ripple inline-flex items-center gap-2">
                <MinecraftIcon name="nether-star" size={20} />
                欣赏作品
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Guide Cards */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <h2 className="mc-heading text-center text-2xl animate-title-glow">选择你的红石之路</h2>
        <div className="mc-divider" />
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {guideCards.map((card, idx) => (
            <Link
              key={card.href}
              href={card.href}
              className={`group mc-card-grass mc-card-animated flex flex-col items-center text-center animate-fade-in-up`}
              style={{ animationDelay: `${idx * 150 + 100}ms` }}
            >
              <div className="transition-transform duration-300 group-hover:rotate-6">
                <MinecraftIcon
                  name={card.icon as "redstone-dust" | "piston" | "nether-star"}
                  size={56}
                />
              </div>
              <h3 className="mt-4 font-display text-3xl text-[#FFE8D8] group-hover:text-[#FF8060] transition-colors"
                style={{ textShadow: "1px 1px 0 rgba(0,0,0,0.4)" }}>
                {card.title}
              </h3>
              <p className="mt-3 text-sm text-[#8A7A60] leading-relaxed">
                {card.description}
              </p>
              <span className="mt-4 text-xs text-[#6A5040] group-hover:text-[#FF8060] transition-all group-hover:translate-x-1">
                了解更多 →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Feature highlight */}
      <section className="mc-footer">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            {[ 
              { icon: "book", title: "图文并茂", desc: "每篇攻略都配有详细的步骤说明和示意图，让学习过程一目了然。" },
              { icon: "redstone-torch", title: "视频教学", desc: "嵌入 Bilibili 视频，直观展示红石机器的运行原理。" },
              { icon: "nether-star", title: "难度分级", desc: "从 1 星到 5 星，每篇文章都标注了难度等级，循序渐进。" },
            ].map((f, idx) => (
              <div key={f.title} className="text-center animate-fade-in-up" style={{ animationDelay: `${idx * 200}ms` }}>
                <div className="inline-flex justify-center animate-float" style={{ animationDuration: `${3 + idx}s` }}>
                  <MinecraftIcon
                    name={f.icon as "book" | "redstone-torch" | "nether-star"}
                    size={40}
                  />
                </div>
                <h3 className="mt-4 font-display text-2xl text-[#C0B8A0]"
                  style={{ textShadow: "1px 1px 0 rgba(0,0,0,0.4)" }}>
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-[#6A6050]">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}