import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mc-footer">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center"
                style={{
                  border: "2px solid #1A1814",
                  background: "linear-gradient(180deg, #D84030 0%, #B03020 100%)",
                  boxShadow: "inset 0 1px 0 rgba(255,150,130,0.3)",
                }}
              >
                <span className="font-pixel text-[8px] text-white">RS</span>
              </div>
              <span className="font-display text-xl text-[#FFE8D8]"
                style={{ textShadow: "1px 1px 0 rgba(0,0,0,0.5)" }}>
                MC 红石攻略
              </span>
            </div>
            <p className="mt-3 text-sm text-[#6A6050]">
              掌握红石科技，从入门到生电
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-xl text-[#C0B8A0]">快速导航</h3>
            <ul className="mt-3 space-y-2">
              {[
                { href: "/basics", label: "基础红石元件" },
                { href: "/advanced", label: "进阶红石机械" },
                { href: "/showcase", label: "社区神仙建筑" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#8A7A60] transition-colors hover:text-[#FF9A80]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Disclaimer */}
          <div>
            <h3 className="font-display text-xl text-[#C0B8A0]">免责声明</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#6A6050]">
              本站为非官方 Minecraft 社区网站，与 Mojang Studios 及 Microsoft
              无任何关联。Minecraft 是 Mojang AB 的商标。
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t-2 border-[#1A1814] pt-6 sm:flex-row">
          <p className="text-xs text-[#4A4438]">
            &copy; {new Date().getFullYear()} MC 红石攻略 - 非 Mojang 官方
          </p>
          <a
            href="https://github.com/aegyjohtgu2863578638-blip/221_coding"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[#6A6050] transition-colors hover:text-[#FF9A80]"
          >
            GitHub 仓库
          </a>
        </div>
      </div>
    </footer>
  );
}