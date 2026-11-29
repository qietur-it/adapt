"use client";

import { headerNavigation } from "@/lib/data";
import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import FullLogo from "./FullLogo";
import LanguageSwitcher from "./LanguageSwitcher";

const ease = [0.22, 1, 0.36, 1] as const;

// Flattened version of the nav for the mobile overlay
const mobileItems = headerNavigation.flatMap((item) =>
  item.type === "link"
    ? [{ kind: "link" as const, href: item.href as string, key: item.key as string, nested: false }]
    : [
        { kind: "label" as const, key: item.key as string },
        ...item.children.map((child) => ({
          kind: "link" as const,
          href: child.href as string,
          key: child.key as string,
          nested: true,
        })),
      ],
);

const Header = () => {
  const nav = useTranslations("Navigation");
  const head = useTranslations("Header");
  const button = useTranslations("Buttons");

  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Prevent background scrolling while mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const transition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.6, ease };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-0 pt-0 md:px-6 md:pt-6">
        <div className="mx-auto max-w-7xl">

          {/* Main navigation */}
          <motion.nav
            initial={shouldReduceMotion ? false : { y: -25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={transition}
            className="relative flex items-center justify-between bg-linen px-5 py-3.5 text-primary shadow-[0_8px_35px_rgba(0,0,0,0.07)]  md:px-8 md:py-4"
            aria-label="Main navigation"
          >

            {/* Logo */}
            <Link
              href="/"
              aria-label="Home"
              className="relative z-10 shrink-0"
              onClick={() => setMenuOpen(false)}
            >
              <FullLogo className="h-10 w-auto md:h-12" />
            </Link>

            {/* Desktop navigation */}
            <div className="hidden items-center gap-7 lg:flex xl:gap-9">
              {headerNavigation.map((item) => {
                /* ---------- Single link ---------- */
                if (item.type === "link") {
                  const active = isActive(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="group relative py-2 text-sm tracking-wide transition-colors duration-300 hover:opacity-60"
                    >
                      <span className={active ? "font-black" : ""}>{nav(item.key)}</span>

                      {/* Active indicator */}
                      <span
                        className={`absolute -bottom-1 left-0 h-0.75 bg-primary transition-all duration-500 ${
                          active ? "w-full font-black" : "w-0 group-hover:w-full"
                        }`}
                      />

                      {active && (
                        <motion.span
                          layoutId="desktop-active-dot"
                          className="absolute -bottom-1.5 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-primary"
                        />
                      )}
                    </Link>
                  );
                }

                /* ---------- Dropdown group ---------- */
                const groupActive = item.children.some((child) =>
                  isActive(child.href),
                );
                const open = openGroup === item.key;

                return (
                  <div
                    key={item.key}
                    className="relative"
                    onMouseEnter={() => setOpenGroup(item.key)}
                    onMouseLeave={() => setOpenGroup(null)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                        setOpenGroup(null);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") setOpenGroup(null);
                    }}
                  >
                    <button
                      type="button"
                      aria-haspopup="menu"
                      aria-expanded={open}
                      onClick={() => setOpenGroup(open ? null : item.key)}
                      className="group relative flex items-center gap-1.5 py-2 text-sm tracking-wide transition-colors duration-300 hover:opacity-60"
                    >
                      <span className={groupActive ? "font-black" : ""}>
                        {nav(item.key)}
                      </span>

                      <svg
                        viewBox="0 0 10 6"
                        fill="none"
                        aria-hidden="true"
                        className={`h-1.5 w-2.5 transition-transform duration-300 ${
                          open ? "rotate-180" : ""
                        }`}
                      >
                        <path
                          d="M1 1l4 4 4-4"
                          stroke="currentColor"
                          strokeWidth="1.3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>

                      {/* Active indicator (same as single links) */}
                      <span
                        className={`absolute -bottom-1 left-0 h-0.75 bg-primary transition-all duration-500 ${
                          groupActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />

                      {groupActive && (
                        <motion.span
                          layoutId="desktop-active-dot"
                          className="absolute -bottom-1.5 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-primary"
                        />
                      )}
                    </button>

                    <AnimatePresence>
                      {open && (
                        <motion.div
                          role="menu"
                          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
                          transition={{
                            duration: shouldReduceMotion ? 0 : 0.25,
                            ease,
                          }}
                          // pt-4 keeps the hover area continuous between trigger and panel
                          className="absolute left-0 top-full z-50 w-64 pt-4"
                        >
                          <div className="border border-primary/10 bg-linen py-2 shadow-[0_8px_35px_rgba(0,0,0,0.07)]">
                            {item.children.map((child) => {
                              const childActive = isActive(child.href);

                              return (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  role="menuitem"
                                  aria-current={childActive ? "page" : undefined}
                                  onClick={() => setOpenGroup(null)}
                                  className="group/item relative flex items-center justify-between px-5 py-3 text-sm tracking-wide transition-colors duration-300 hover:bg-primary/5"
                                >
                                  <span
                                    className={`transition-opacity duration-300 ${
                                      childActive
                                        ? "font-black"
                                        : "opacity-70 group-hover/item:opacity-100"
                                    }`}
                                  >
                                    {nav(child.key)}
                                  </span>

                                  {childActive ? (
                                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                                  ) : (
                                    <span className="text-base opacity-0 transition-all duration-300 group-hover/item:translate-x-1 group-hover/item:opacity-60">
                                      →
                                    </span>
                                  )}
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Desktop language switcher */}
            <div className="md:flex items-center gap-4 hidden">
              <LanguageSwitcher />

              <Link href="/contact" className="py-2 px-6 bg-primary text-linen border border-primary">{button("get-in-touch")}</Link>
            </div>

            {/* Mobile controls */}
            <div className="flex items-center gap-4 lg:hidden">
              <LanguageSwitcher />

              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                className="relative z-10 flex h-11 w-11 items-center justify-center border border-primary/15 transition-colors hover:bg-primary/5"
              >
                <span className="relative flex h-4 w-5 flex-col justify-center">
                  <motion.span
                    animate={
                      menuOpen
                        ? { rotate: 45, y: 0 }
                        : { rotate: 0, y: -4 }
                    }
                    transition={{ duration: 0.3 }}
                    className="absolute h-px w-5 bg-primary"
                  />

                  <motion.span
                    animate={
                      menuOpen
                        ? { rotate: -45, y: 0 }
                        : { rotate: 0, y: 4 }
                    }
                    transition={{ duration: 0.3 }}
                    className="absolute h-px w-5 bg-primary"
                  />
                </span>
              </button>
            </div>

          </motion.nav>
        </div>
      </header>

      {/* Mobile navigation overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
            className="fixed inset-0 z-40 bg-linen text-primary lg:hidden"
          >
            {/* Menu content */}
            <motion.div
              initial={shouldReduceMotion ? false : { y: -35 }}
              animate={{ y: 0 }}
              exit={shouldReduceMotion ? undefined : { y: -25 }}
              transition={transition}
              className="flex h-full flex-col overflow-y-auto px-8 pb-10 pt-28"
            >

              {/* Small label */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="mb-8 text-xs uppercase tracking-[0.3em] text-primary/50"
              >
                {head("mobile-title")}
              </motion.p>

              {/* Navigation links */}
              <nav className="flex flex-col">
                {mobileItems.map((item, index) => {
                  const itemTransition = {
                    duration: shouldReduceMotion ? 0 : 0.4,
                    delay: shouldReduceMotion ? 0 : 0.08 + index * 0.07,
                    ease,
                  };

                  /* Group label (not a link) */
                  if (item.kind === "label") {
                    return (
                      <motion.p
                        key={`label-${item.key}`}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={itemTransition}
                        className="border-b border-primary/15 pb-2 pt-6 text-xs uppercase tracking-[0.3em] text-primary/50"
                      >
                        {nav(item.key)}
                      </motion.p>
                    );
                  }

                  const active = isActive(item.href);

                  return (
                    <motion.div
                      key={item.href}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                      transition={itemTransition}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`group flex items-center justify-between border-b border-primary/15 py-4 ${
                          item.nested ? "pl-5" : ""
                        }`}
                      >
                        <span
                          className={`font-display transition-opacity duration-300 ${
                            item.nested ? "text-2xl" : "text-3xl"
                          } ${
                            active ? "opacity-100" : "opacity-60 group-hover:opacity-100"
                          }`}
                        >
                          {nav(item.key)}
                        </span>

                        <span className="flex items-center gap-3">
                          {active && (
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                          )}

                          <motion.span
                            animate={{ x: active ? 0 : -5, opacity: active ? 1 : 0.35 }}
                            className="text-xl"
                          >
                            →
                          </motion.span>
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Bottom decoration */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-auto pt-12"
              >
                <Link href="/contact" className="block text-center mb-5 py-2 px-6 bg-primary text-linen border border-primary">{button("get-in-touch")}</Link>

                <div className="mb-5 h-px bg-primary/15" />

                <p className="text-xs text-center uppercase tracking-[0.25em] text-primary/50">
                  Adapt — {head("punchline")}
                </p>
              </motion.div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
