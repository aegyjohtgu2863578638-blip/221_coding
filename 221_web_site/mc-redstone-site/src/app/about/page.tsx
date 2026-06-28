export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="text-center">
        <h1 className="mc-heading text-3xl">关于本站</h1>
        <div className="mc-divider" />
      </div>

      <div className="mc-card space-y-6 text-gray-300 leading-relaxed">
        <p>
          <strong className="text-redstone-light">MC 红石攻略</strong>{" "}
          是一个致力于 Minecraft 红石科技教育的非官方社区网站。
        </p>

        <p>
          我们的目标是帮助每一位 Minecraft 玩家——无论你是刚刚接触红石的新手，还是已经在生电领域深耕的老玩家——都能在这里找到有价值的内容。从最基础的红石粉、红石火把开始，到复杂的全自动农场、物品分类系统，再到令人叹为观止的红石计算器和神经网络，我们力求覆盖红石科技的每一个层面。
        </p>

        <h2 className="font-display text-2xl text-white">内容特色</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>每篇文章都标注了难度等级（1-5 星），方便你按需选择</li>
          <li>图文并茂的步骤说明，复杂概念配有示意图</li>
          <li>嵌入 Bilibili / YouTube 视频，直观展示机器运行原理</li>
          <li>持续更新，紧跟 Minecraft 最新版本的红石机制</li>
        </ul>

        <h2 className="font-display text-2xl text-white">免责声明</h2>
        <p className="text-sm text-gray-500">
          本站为非官方 Minecraft 社区网站，与 Mojang Studios 及 Microsoft
          无任何关联。Minecraft 是 Mojang AB 的商标。本站所有内容仅供学习交流使用，不用于商业用途。
        </p>
      </div>
    </div>
  );
}