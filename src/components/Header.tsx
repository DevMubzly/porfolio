"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { scrollToId } from "@/lib/scroll";

const navItems = [
  { label: "Home", href: "#home" },
  // { label: "Work", href: "#work" },
  // { label: "Projects", href: "#projects" },
  // { label: "Articles", href: "#articles" },
  { label: "Contact", href: "#contact" },
  { label: "CV", href: "/cv" },
];

const pillLink = "relative px-1.5 sm:px-3 py-2 rounded-full whitespace-nowrap text-[11px] sm:text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-200";

export function Header() {
  const router = useRouter();
  const pathname = usePathname();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const id = href.slice(1);

      if (pathname !== "/") {
        router.push(`/#${id}`);
        return;
      }

      requestAnimationFrame(() => scrollToId(id));
    }
  };

  const renderItem = (navItem: (typeof navItems)[number], classes: string) =>
    navItem.href.startsWith("#") ? (
      <a key={navItem.href} href={navItem.href} onClick={(e) => handleClick(e, navItem.href)} className={classes}>
        {navItem.label}
      </a>
    ) : (
      <Link
        key={navItem.href}
        href={navItem.href}
        scroll={true}
        onClick={() => {
          if (pathname === navItem.href) {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }}
        className={classes}
      >
        {navItem.label}
      </Link>
    );

  return (
    <div className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 min-[1400px]:left-auto min-[1400px]:right-0 min-[1400px]:w-[max(6rem,calc((100%_-_928px)/2))] min-[1400px]:translate-x-0 min-[1400px]:flex min-[1400px]:justify-center z-50 max-w-[calc(100vw-2rem)] print:hidden">
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      whileHover={{ y: -2 }}
      whileTap={{ y: 2 }}
      className="btn-3d flex items-center p-1 rounded-full border border-[var(--border)] dark:border-transparent bg-[var(--bg-secondary)]/80 backdrop-blur-xl max-w-full overflow-x-auto"
    >
      {navItems.map((navItem) => renderItem(navItem, pillLink))}
      <div className="w-px h-5 bg-[var(--border)] mx-1 flex-shrink-0" />
      <div className="flex-shrink-0">
        <ThemeSwitcher />
      </div>
    </motion.nav>
    </div>
  );
}
