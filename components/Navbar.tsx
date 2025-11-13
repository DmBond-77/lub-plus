"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteData } from "@/data/siteData";
import Container from "@/components/Container";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const { company, menu } = siteData;

  const sectionIds = menu.map((m) => m.href.replace("#", ""));

  // Illumination of the active section
  useEffect(() => {
    const sectionElements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => ({
            id: entry.target.id,
            ratio: entry.intersectionRatio,
          }));

        if (visibleSections.length > 0) {
          const mostVisible = visibleSections.reduce((prev, curr) =>
            curr.ratio > prev.ratio ? curr : prev
          );
          setActive(mostVisible.id);
        }
      },
      { threshold: Array.from({ length: 101 }, (_, i) => i / 100) }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds]);

  // Sticky header
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Esc закрывает меню
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Блокируем scroll при открытом меню
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 w-full z-30 transition-all duration-500 ${
          scrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border"
            : "bg-transparent"
        }`}
        role="banner"
      >
        <Container>
          <nav
            className="flex items-center justify-between py-3"
            aria-label="Основная навигация"
          >
            {/* Logo */}
            <a
              href="#home"
              className="flex items-center gap-3 min-w-[180px]"
              aria-label="На главную страницу Lub Plus Kazakhstan"
            >
              <Image
                src="/images/logo.png"
                alt="Логотип Lub Plus Казахстан"
                width={150}
                height={50}
                priority
              />
              <span className="text-primary font-bold text-2xl tracking-wide">
                {company.logoText}
              </span>
            </a>

            {/* Desktop Menu */}
            <ul className="hidden lg:flex gap-8 text-sm uppercase tracking-wide">
              {menu.map((item) => {
                const id = item.href.replace("#", "");
                const isActive = active === id;

                return (
                  <li key={item.id} className="relative group">
                    <a
                      href={item.href}
                      onClick={() => {
                        setOpen(false);
                        setTimeout(() => {
                          const el = document.getElementById(id);
                          if (el) el.scrollIntoView({ behavior: "smooth" });
                          setActive(id);
                        }, 50);
                      }}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative inline-block pb-1 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:rounded-sm ${
                        isActive
                          ? "text-primary font-semibold"
                          : "text-white group-hover:text-ring"
                      }`}
                    >
                      {item.label}
                      <span
                        className={`absolute left-0 bottom-0 h-0.5 bg-primary transition-all duration-500 ${
                          isActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Mobile Toggle */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden text-white hover:text-primary cursor-pointer transition-colors"
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
          </nav>
        </Container>
      </motion.header>

      {/* Overlay + Sidebar */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 bg-background/70 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />

            <motion.aside
              id="mobile-menu"
              className="fixed top-0 left-0 w-3/4 max-w-xs h-full bg-background z-50 shadow-xl border-r border-border"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.6, ease: [0.25, 1, 0.3, 1] }}
              role="dialog"
              aria-modal="true"
            >
              <nav className="p-6 flex flex-col h-full">
                <button
                  onClick={() => setOpen(false)}
                  className="mb-6 text-white hover:text-primary transition-colors self-end cursor-pointer focus-visible:ring-2 focus-visible:ring-primary focus-visible:rounded-sm"
                  aria-label="Закрыть меню"
                >
                  <X size={28} />
                </button>

                <ul className="flex flex-col gap-4">
                  {menu.map((item, i) => {
                    const id = item.href.replace("#", "");
                    const isActive = active === id;

                    return (
                      <motion.li
                        key={item.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * i }}
                        className="group"
                      >
                        <a
                          href={item.href}
                          onClick={() => {
                            setOpen(false);
                            setTimeout(() => {
                              const el = document.getElementById(id);
                              if (el) el.scrollIntoView({ behavior: "smooth" });
                              setActive(id);
                            }, 50);
                          }}
                          aria-current={isActive ? "page" : undefined}
                          className={`relative inline-block pb-1 text-lg font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:rounded-sm ${
                            isActive
                              ? "text-primary"
                              : "text-white group-hover:text-ring"
                          }`}
                        >
                          {item.label}
                          <span
                            className={`absolute left-0 bottom-0 h-0.5 bg-primary transition-all duration-500 ${
                              isActive ? "w-full" : "w-0 group-hover:w-full"
                            }`}
                          />
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>

                <div className="mt-auto pt-8 border-t border-border text-sm text-white space-y-1">
                  <p>
                    <a
                      href={`tel:${company.phone}`}
                      className="hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:rounded-sm"
                    >
                      {company.phone}
                    </a>
                  </p>
                  <p>
                    <a
                      href={`mailto:${company.email}`}
                      className="hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:rounded-sm"
                    >
                      {company.email}
                    </a>
                  </p>
                </div>
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
